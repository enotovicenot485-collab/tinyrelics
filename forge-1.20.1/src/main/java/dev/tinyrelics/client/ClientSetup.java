package dev.tinyrelics.client;

import net.minecraft.client.renderer.item.ItemProperties;
import net.minecraft.resources.ResourceLocation;
import dev.tinyrelics.ChaosSet;
import dev.tinyrelics.TinyRelics;
import net.minecraftforge.client.event.RenderPlayerEvent;
import net.minecraft.client.KeyMapping;
import net.minecraft.client.renderer.entity.EntityRenderer;
import net.minecraft.client.renderer.entity.LivingEntityRenderer;
import net.minecraft.world.entity.EntityType;
import net.minecraftforge.client.event.EntityRenderersEvent;
import net.minecraftforge.client.event.RegisterKeyMappingsEvent;
import net.minecraftforge.fml.event.lifecycle.FMLClientSetupEvent;
import net.minecraft.client.gui.screens.MenuScreens;
import net.minecraftforge.client.event.RegisterParticleProvidersEvent;
import net.minecraftforge.eventbus.api.IEventBus;
import net.minecraftforge.common.MinecraftForge;
import org.lwjgl.glfw.GLFW;

/** Client-only registration: the menu key and the renderer of flying weapons. */
public final class ClientSetup {
    public static final KeyMapping MENU_KEY =
            new KeyMapping("key.tinyrelics.menu", GLFW.GLFW_KEY_K, "key.categories.tinyrelics");

    public static final KeyMapping SUPER_KEY =
            new KeyMapping("key.tinyrelics.super", GLFW.GLFW_KEY_R, "key.categories.tinyrelics");

    public static final KeyMapping ARMOR_KEY =
            new KeyMapping("key.tinyrelics.armor", GLFW.GLFW_KEY_I, "key.categories.tinyrelics");

    private ClientSetup() {
    }

    private static void registerScreens(FMLClientSetupEvent event) {
        event.enqueueWork(() -> {
            registerBowProperties();
            MenuScreens.register(TinyRelics.BLOOD_ALTAR_MENU.get(), BloodAltarScreen::new);
            MenuScreens.register(TinyRelics.BONE_CRUSHER_MENU.get(), BoneMachineScreen::new);
            MenuScreens.register(TinyRelics.SOUL_PRESS_MENU.get(), BoneMachineScreen::new);
            MenuScreens.register(TinyRelics.SHADOW_LOOM_MENU.get(), ShadowMachineScreen::new);
            MenuScreens.register(TinyRelics.PHANTOM_SPOOLER_MENU.get(), ShadowMachineScreen::new);
        });
    }

    public static void init(IEventBus modBus) {
        modBus.addListener(ClientSetup::registerKeys);
        modBus.addListener(ClientSetup::registerScreens);
        modBus.addListener(ClientSetup::registerRenderers);
        modBus.addListener(ClientSetup::registerParticles);
        // The banner pictures of the creative tab: drawing them, and keeping hands off the cells under them.
        MinecraftForge.EVENT_BUS.addListener(TabBanners::onForeground);
        MinecraftForge.EVENT_BUS.addListener(TabBanners::onMousePressed);
        MinecraftForge.EVENT_BUS.addListener(TabBanners::onMouseReleased);
        MinecraftForge.EVENT_BUS.addListener(TabBanners::onKeyPressed);
        MinecraftForge.EVENT_BUS.addListener(TabBanners::onTooltip);
        MinecraftForge.EVENT_BUS.addListener(ClientSetup::hideVanished);
        MinecraftForge.EVENT_BUS.addListener(BloodHud::onRender);
        MinecraftForge.EVENT_BUS.addListener(CharmEffect::onRender);
        MinecraftForge.EVENT_BUS.addListener(GuideScreen::onRightClick);
        modBus.addListener(ClientSetup::addLayers);
    }

    /**
     * Invisibility alone still shows armor and the item in hand. A wearer of the full
     * Chaos Assassin set is not drawn at all while invisible.
     */
    private static void hideVanished(RenderPlayerEvent.Pre event) {
        if (event.getEntity().isInvisible() && ChaosSet.hasFullSet(event.getEntity())) {
            event.setCanceled(true);
        }
    }

    private static void registerBowProperties() {
        var pull = new ResourceLocation("pull");
        ItemProperties.register(TinyRelics.CELESTIAL_BOW.get(), pull, (stack, level, entity, seed) ->
                entity != null && entity.getUseItem() == stack ? (stack.getUseDuration() - entity.getUseItemRemainingTicks()) / 20.0F : 0.0F);
        var pulling = new ResourceLocation("pulling");
        ItemProperties.register(TinyRelics.CELESTIAL_BOW.get(), pulling, (stack, level, entity, seed) ->
                entity != null && entity.getUseItem() == stack ? 1.0F : 0.0F);
    }

    private static void registerKeys(RegisterKeyMappingsEvent event) {
        event.register(MENU_KEY);
        event.register(SUPER_KEY);
        event.register(ARMOR_KEY);
    }

    private static void registerParticles(RegisterParticleProvidersEvent event) {
        // Six swirl frames over 12 ticks, four spark frames over 8 ticks.
        event.registerSpriteSet(TinyRelics.CHAOS_VORTEX.get(), sprites -> new ChaosParticle.Provider(sprites, 12, 0.5F, 0.0F));
        event.registerSpriteSet(TinyRelics.CHAOS_SPARK.get(), sprites -> new ChaosParticle.Provider(sprites, 8, 0.22F, 0.0F));
        // Blood: five drop frames that fall, six crescent frames that hang in the air.
        event.registerSpriteSet(TinyRelics.BLOOD_DROP.get(), sprites -> new ChaosParticle.Provider(sprites, 10, 0.2F, 0.8F));
        event.registerSpriteSet(TinyRelics.BLOOD_SLASH.get(), sprites -> new ChaosParticle.Provider(sprites, 12, 0.55F, 0.0F));
        // The blood tornado: drops keep one random picture, crescents play their frames.
        event.registerSpriteSet(TinyRelics.VORTEX_DROP.get(), sprites -> new OrbitParticle.Provider(sprites, false, 0.2F));
        event.registerSpriteSet(TinyRelics.VORTEX_SLASH.get(), sprites -> new OrbitParticle.Provider(sprites, true, 0.6F));
        // Hearts beat three times on their way up, mist is half see-through, streaks give the feel of speed.
        event.registerSpriteSet(TinyRelics.VORTEX_HEART.get(), sprites -> new OrbitParticle.Provider(sprites, true, 0.38F, 3, 1.0F));
        event.registerSpriteSet(TinyRelics.VORTEX_MIST.get(), sprites -> new OrbitParticle.Provider(sprites, true, 0.95F, 1, 0.55F));
        event.registerSpriteSet(TinyRelics.VORTEX_STREAK.get(), sprites -> new OrbitParticle.Provider(sprites, true, 0.7F, 2, 1.0F));
        // The heart that floats up from everyone the vortex heals.
        event.registerSpriteSet(TinyRelics.BLOOD_HEART.get(), sprites -> new ChaosParticle.Provider(sprites, 18, 0.3F, -0.15F));
        // The staff's ghost fire. Negative gravity makes a particle float upwards.
        event.registerSpriteSet(TinyRelics.GHOST_FLAME.get(), sprites -> new ChaosParticle.Provider(sprites, 12, 0.3F, -0.25F));
        event.registerSpriteSet(TinyRelics.GHOST_WISP.get(), sprites -> new ChaosParticle.Provider(sprites, 24, 0.4F, -0.12F));
        event.registerSpriteSet(TinyRelics.GHOST_FIRE.get(), sprites -> new ChaosParticle.Provider(sprites, 12, 0.5F, -0.03F));
        // Thor's Hammer electricity; the crack lies flat on the ground.
        event.registerSpriteSet(TinyRelics.THOR_SPARK.get(), sprites -> new ChaosParticle.Provider(sprites, 10, 0.25F, 0.0F));
        event.registerSpriteSet(TinyRelics.THOR_BOLT.get(), sprites -> new ChaosParticle.Provider(sprites, 8, 0.45F, 0.0F));
        event.registerSpriteSet(TinyRelics.THOR_FLASH.get(), sprites -> new ChaosParticle.Provider(sprites, 10, 0.95F, 0.0F));
        event.registerSpriteSet(TinyRelics.THOR_CRACK.get(), GroundParticle.Provider::new);
        // Blood rain: slow heavy clouds, drops that fall fast and straight, a splash where they land.
        event.registerSpriteSet(TinyRelics.BLOOD_CLOUD.get(), sprites -> new ChaosParticle.Provider(sprites, 34, 1.5F, 0.0F));
        event.registerSpriteSet(TinyRelics.BLOOD_RAIN.get(), sprites -> new ChaosParticle.Provider(sprites, 9, 0.45F, 0.0F));
        event.registerSpriteSet(TinyRelics.BLOOD_SPLASH.get(), sprites -> new ChaosParticle.Provider(sprites, 10, 0.5F, 0.0F));
        // The assassin's steam: thick puffs that rise a little, and a swirl that spreads flat over the ground.
        event.registerSpriteSet(TinyRelics.CHAOS_STEAM.get(), sprites -> new ChaosParticle.Provider(sprites, 30, 0.95F, -0.012F));
        event.registerSpriteSet(TinyRelics.CHARM_SPARK.get(), sprites -> new ChaosParticle.Provider(sprites, 26, 0.16F, 0.0F));
        event.registerSpriteSet(TinyRelics.CHAOS_SWIRL.get(), sprites -> new GroundParticle.Provider(sprites, 6, 24));
    }

    /** Players and armor stands get the pulsing glow of the necromancer armor. */
    @SuppressWarnings("rawtypes")
    private static void addLayers(EntityRenderersEvent.AddLayers event) {
        for (var skin : event.getSkins()) {
            addGlow((EntityRenderer) event.getSkin(skin));
        }
        addGlow((EntityRenderer) event.getRenderer(EntityType.ARMOR_STAND));
    }

    @SuppressWarnings({"unchecked", "rawtypes"})
    private static void addGlow(EntityRenderer renderer) {
        if (renderer instanceof LivingEntityRenderer living) {
            living.addLayer(new NecroGlowLayer(living));
        }
    }

    private static void registerRenderers(EntityRenderersEvent.RegisterRenderers event) {
        event.registerEntityRenderer(TinyRelics.THROWN_RELIC.get(), ThrownRelicRenderer::new);
        event.registerBlockEntityRenderer(TinyRelics.BONE_MACHINE_ENTITY.get(), BoneMachineRenderer::new);
        event.registerBlockEntityRenderer(TinyRelics.SHADOW_MACHINE_ENTITY.get(), ShadowMachineRenderer::new);
    }
}
