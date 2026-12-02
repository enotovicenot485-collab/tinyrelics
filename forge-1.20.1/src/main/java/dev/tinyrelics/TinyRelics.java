package dev.tinyrelics;

import dev.tinyrelics.client.ClientSetup;
import net.minecraft.core.particles.ParticleType;
import net.minecraft.core.particles.SimpleParticleType;
import net.minecraft.world.entity.EntityType;
import net.minecraft.world.entity.MobCategory;
import net.minecraft.world.item.ArmorItem;
import net.minecraft.world.item.BowItem;
import net.minecraft.core.registries.Registries;
import net.minecraft.network.chat.Component;
import net.minecraft.world.item.CreativeModeTab;
import net.minecraft.world.inventory.MenuType;
import net.minecraft.world.item.BlockItem;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.SoundType;
import net.minecraft.world.level.block.entity.BlockEntityType;
import net.minecraft.world.level.block.state.BlockBehaviour;
import net.minecraftforge.common.extensions.IForgeMenuType;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.Rarity;
import net.minecraftforge.api.distmarker.Dist;
import net.minecraftforge.eventbus.api.IEventBus;
import net.minecraftforge.fml.DistExecutor;
import net.minecraftforge.fml.common.Mod;
import net.minecraftforge.fml.javafmlmod.FMLJavaModLoadingContext;
import net.minecraftforge.fml.loading.FMLPaths;
import net.minecraftforge.registries.DeferredRegister;
import net.minecraftforge.registries.ForgeRegistries;
import net.minecraftforge.registries.RegistryObject;

@Mod(TinyRelics.MODID)
public class TinyRelics {
    public static final String MODID = "tinyrelics";

    public static final DeferredRegister<Item> ITEMS = DeferredRegister.create(ForgeRegistries.ITEMS, MODID);
    public static final DeferredRegister<EntityType<?>> ENTITIES = DeferredRegister.create(ForgeRegistries.ENTITY_TYPES, MODID);
    public static final DeferredRegister<ParticleType<?>> PARTICLES = DeferredRegister.create(ForgeRegistries.PARTICLE_TYPES, MODID);

    /** The purple swirl and spark of the Chaos Boomerang. */
    public static final RegistryObject<SimpleParticleType> CHAOS_VORTEX = PARTICLES.register("chaos_vortex", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> CHAOS_SPARK = PARTICLES.register("chaos_spark", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> CHAOS_STEAM = PARTICLES.register("chaos_steam", () -> new SimpleParticleType(false));
    /** The golden spark of a Charm of Keeping breaking. */
    public static final RegistryObject<SimpleParticleType> CHARM_SPARK = PARTICLES.register("charm_spark", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> CHAOS_SWIRL = PARTICLES.register("chaos_swirl", () -> new SimpleParticleType(false));
    /** The falling drop and the crescent streak of the Blood Blade. */
    public static final RegistryObject<SimpleParticleType> BLOOD_DROP = PARTICLES.register("blood_drop", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> BLOOD_CLOUD = PARTICLES.register("blood_cloud", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> BLOOD_RAIN = PARTICLES.register("blood_rain", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> BLOOD_SPLASH = PARTICLES.register("blood_splash", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> BLOOD_SLASH = PARTICLES.register("blood_slash", () -> new SimpleParticleType(false));
    /** The same pictures, but circling the player in the blood tornado. */
    public static final RegistryObject<SimpleParticleType> VORTEX_DROP = PARTICLES.register("vortex_drop", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> VORTEX_SLASH = PARTICLES.register("vortex_slash", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> VORTEX_HEART = PARTICLES.register("vortex_heart", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> VORTEX_MIST = PARTICLES.register("vortex_mist", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> VORTEX_STREAK = PARTICLES.register("vortex_streak", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> BLOOD_HEART = PARTICLES.register("blood_heart", () -> new SimpleParticleType(false));
    /** The ghost fire of the Staff of the Undead: eye flame, rising soul, ground fire. */
    public static final RegistryObject<SimpleParticleType> GHOST_FLAME = PARTICLES.register("ghost_flame", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> GHOST_WISP = PARTICLES.register("ghost_wisp", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> GHOST_FIRE = PARTICLES.register("ghost_fire", () -> new SimpleParticleType(false));
    /** Thor's Hammer: spark, lightning arc, impact flash and the crack on the ground. */
    public static final RegistryObject<SimpleParticleType> THOR_SPARK = PARTICLES.register("thor_spark", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> THOR_BOLT = PARTICLES.register("thor_bolt", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> THOR_FLASH = PARTICLES.register("thor_flash", () -> new SimpleParticleType(false));
    public static final RegistryObject<SimpleParticleType> THOR_CRACK = PARTICLES.register("thor_crack", () -> new SimpleParticleType(false));

    public static final RegistryObject<Item> KEEPING_CHARM = ITEMS.register("keeping_charm",
            () -> new KeepingCharmItem(new Item.Properties().stacksTo(16).rarity(Rarity.RARE)));
    /** The guide: given once on first login, and crafted from a book and a gold nugget. */
    public static final RegistryObject<Item> GUIDE_BOOK = ITEMS.register("guide_book",
            () -> new GuideBookItem(new Item.Properties().stacksTo(1)));

    public static final RegistryObject<Item> CELESTIAL_HELMET = ITEMS.register("celestial_helmet",
            () -> new CelestialArcherArmorItem(ArmorItem.Type.HELMET, new Item.Properties().rarity(Rarity.RARE)));
    public static final RegistryObject<Item> CELESTIAL_CHESTPLATE = ITEMS.register("celestial_chestplate",
            () -> new CelestialArcherArmorItem(ArmorItem.Type.CHESTPLATE, new Item.Properties().rarity(Rarity.RARE)));
    public static final RegistryObject<Item> CELESTIAL_LEGGINGS = ITEMS.register("celestial_leggings",
            () -> new CelestialArcherArmorItem(ArmorItem.Type.LEGGINGS, new Item.Properties().rarity(Rarity.RARE)));
    public static final RegistryObject<Item> CELESTIAL_BOOTS = ITEMS.register("celestial_boots",
            () -> new CelestialArcherArmorItem(ArmorItem.Type.BOOTS, new Item.Properties().rarity(Rarity.RARE)));
    public static final RegistryObject<Item> CELESTIAL_BOW = ITEMS.register("celestial_bow",
            () -> new BowItem(new Item.Properties().rarity(Rarity.RARE).durability(384)));

    public static final RegistryObject<Item> THOR_HAMMER = ITEMS.register("thor_hammer",
            () -> new ThorHammerItem(new Item.Properties().stacksTo(1).rarity(Rarity.EPIC).fireResistant()));

    public static final RegistryObject<Item> CHAOS_BOOMERANG = ITEMS.register("chaos_boomerang",
            () -> new ChaosBoomerangItem(new Item.Properties().durability(1561).rarity(Rarity.EPIC).fireResistant()));

    public static final RegistryObject<Item> BLOOD_BLADE = ITEMS.register("blood_blade",
            () -> new BloodBladeItem(new Item.Properties().durability(1561).rarity(Rarity.EPIC).fireResistant()));

    public static final RegistryObject<Item> NECRO_HELMET = ITEMS.register("necro_helmet",
            () -> new NecroArmorItem(ArmorItem.Type.HELMET, new Item.Properties().rarity(Rarity.EPIC).fireResistant()));
    public static final RegistryObject<Item> NECRO_CHESTPLATE = ITEMS.register("necro_chestplate",
            () -> new NecroArmorItem(ArmorItem.Type.CHESTPLATE, new Item.Properties().rarity(Rarity.EPIC).fireResistant()));
    public static final RegistryObject<Item> NECRO_LEGGINGS = ITEMS.register("necro_leggings",
            () -> new NecroArmorItem(ArmorItem.Type.LEGGINGS, new Item.Properties().rarity(Rarity.EPIC).fireResistant()));
    public static final RegistryObject<Item> NECRO_BOOTS = ITEMS.register("necro_boots",
            () -> new NecroArmorItem(ArmorItem.Type.BOOTS, new Item.Properties().rarity(Rarity.EPIC).fireResistant()));

    public static final RegistryObject<Item> CHAOS_HELMET = ITEMS.register("chaos_helmet",
            () -> new ChaosArmorItem(ArmorItem.Type.HELMET, new Item.Properties().rarity(Rarity.EPIC).fireResistant()));
    public static final RegistryObject<Item> CHAOS_CHESTPLATE = ITEMS.register("chaos_chestplate",
            () -> new ChaosArmorItem(ArmorItem.Type.CHESTPLATE, new Item.Properties().rarity(Rarity.EPIC).fireResistant()));
    public static final RegistryObject<Item> CHAOS_LEGGINGS = ITEMS.register("chaos_leggings",
            () -> new ChaosArmorItem(ArmorItem.Type.LEGGINGS, new Item.Properties().rarity(Rarity.EPIC).fireResistant()));
    public static final RegistryObject<Item> CHAOS_BOOTS = ITEMS.register("chaos_boots",
            () -> new ChaosArmorItem(ArmorItem.Type.BOOTS, new Item.Properties().rarity(Rarity.EPIC).fireResistant()));

    public static final RegistryObject<Item> BLOOD_HELMET = ITEMS.register("blood_helmet",
            () -> new BloodArmorItem(ArmorItem.Type.HELMET, new Item.Properties().rarity(Rarity.EPIC).fireResistant()));
    public static final RegistryObject<Item> BLOOD_CHESTPLATE = ITEMS.register("blood_chestplate",
            () -> new BloodArmorItem(ArmorItem.Type.CHESTPLATE, new Item.Properties().rarity(Rarity.EPIC).fireResistant()));
    public static final RegistryObject<Item> BLOOD_LEGGINGS = ITEMS.register("blood_leggings",
            () -> new BloodArmorItem(ArmorItem.Type.LEGGINGS, new Item.Properties().rarity(Rarity.EPIC).fireResistant()));
    public static final RegistryObject<Item> BLOOD_BOOTS = ITEMS.register("blood_boots",
            () -> new BloodArmorItem(ArmorItem.Type.BOOTS, new Item.Properties().rarity(Rarity.EPIC).fireResistant()));

    public static final RegistryObject<Item> THOR_CHESTPLATE = ITEMS.register("thor_chestplate",
            () -> new ThorArmorItem(ArmorItem.Type.CHESTPLATE, new Item.Properties().stacksTo(1).rarity(Rarity.EPIC).fireResistant()));
    public static final RegistryObject<Item> THOR_LEGGINGS = ITEMS.register("thor_leggings",
            () -> new ThorArmorItem(ArmorItem.Type.LEGGINGS, new Item.Properties().stacksTo(1).rarity(Rarity.EPIC).fireResistant()));
    public static final RegistryObject<Item> THOR_BOOTS = ITEMS.register("thor_boots",
            () -> new ThorArmorItem(ArmorItem.Type.BOOTS, new Item.Properties().stacksTo(1).rarity(Rarity.EPIC).fireResistant()));

    /** Invisible: fills the cells of the creative tab that hold a banner picture or nothing at all. */
    public static final RegistryObject<Item> TAB_FILLER = ITEMS.register("tab_filler",
            () -> new Item(new Item.Properties().stacksTo(1)));

    // ---- Blood: what mobs drop, the ingot made of it, and the altar that makes it.
    public static final DeferredRegister<Block> BLOCKS = DeferredRegister.create(ForgeRegistries.BLOCKS, MODID);
    public static final DeferredRegister<BlockEntityType<?>> BLOCK_ENTITIES = DeferredRegister.create(ForgeRegistries.BLOCK_ENTITY_TYPES, MODID);
    public static final DeferredRegister<MenuType<?>> MENUS = DeferredRegister.create(ForgeRegistries.MENU_TYPES, MODID);
    public static final RegistryObject<Block> BLOOD_ALTAR = BLOCKS.register("blood_altar",
            () -> new BloodAltarBlock(BlockBehaviour.Properties.of().strength(2.5F).sound(SoundType.NETHER_WOOD)));
    public static final RegistryObject<BlockEntityType<BloodAltarBlockEntity>> BLOOD_ALTAR_ENTITY = BLOCK_ENTITIES.register("blood_altar",
            () -> BlockEntityType.Builder.of(BloodAltarBlockEntity::new, BLOOD_ALTAR.get()).build(null));
    public static final RegistryObject<MenuType<BloodAltarMenu>> BLOOD_ALTAR_MENU = MENUS.register("blood_altar",
            () -> IForgeMenuType.create((id, inventory, extra) -> new BloodAltarMenu(id, inventory)));
    public static final RegistryObject<Item> BLOOD_DROP_ITEM = ITEMS.register("blood_drop", () -> new Item(new Item.Properties()));
    public static final RegistryObject<Item> DIRTY_BLOOD_ITEM = ITEMS.register("dirty_blood_drop", () -> new Item(new Item.Properties()));
    public static final RegistryObject<Item> BLOOD_INGOT = ITEMS.register("blood_ingot", () -> new Item(new Item.Properties()));
    public static final RegistryObject<Item> BLOOD_ALTAR_ITEM = ITEMS.register("blood_altar",
            () -> new BlockItem(BLOOD_ALTAR.get(), new Item.Properties()));

    // ---- Bone: the necromancer's two machines, what they make, and the souls ground out of soul sand.
    public static final RegistryObject<Block> BONE_CRUSHER = BLOCKS.register("bone_crusher", TinyRelics::machine);
    public static final RegistryObject<Block> SOUL_PRESS = BLOCKS.register("soul_press", TinyRelics::machine);
    /** Never placed: BoneMachineRenderer draws its model, turning, inside the crusher. */
    public static final RegistryObject<Block> CRUSHER_ROLLER = BLOCKS.register("crusher_roller",
            () -> new Block(BlockBehaviour.Properties.of().noOcclusion().noLootTable()));
    public static final RegistryObject<BlockEntityType<BoneMachineBlockEntity>> BONE_MACHINE_ENTITY = BLOCK_ENTITIES.register("bone_machine",
            () -> BlockEntityType.Builder.of(BoneMachineBlockEntity::new, BONE_CRUSHER.get(), SOUL_PRESS.get()).build(null));
    public static final RegistryObject<MenuType<BoneMachineMenu>> BONE_CRUSHER_MENU = MENUS.register("bone_crusher",
            () -> IForgeMenuType.create((id, inventory, extra) -> new BoneMachineMenu(id, inventory, false)));
    public static final RegistryObject<MenuType<BoneMachineMenu>> SOUL_PRESS_MENU = MENUS.register("soul_press",
            () -> IForgeMenuType.create((id, inventory, extra) -> new BoneMachineMenu(id, inventory, true)));
    public static final RegistryObject<Item> BONE_POWDER = ITEMS.register("bone_powder", () -> new Item(new Item.Properties()));
    public static final RegistryObject<Item> BONE_INGOT = ITEMS.register("bone_ingot", () -> new Item(new Item.Properties()));
    public static final RegistryObject<Item> SOUL = ITEMS.register("soul", () -> new Item(new Item.Properties()));
    public static final RegistryObject<Item> BONE_CRUSHER_ITEM = ITEMS.register("bone_crusher",
            () -> new BlockItem(BONE_CRUSHER.get(), new Item.Properties()));
    public static final RegistryObject<Item> SOUL_PRESS_ITEM = ITEMS.register("soul_press",
            () -> new BlockItem(SOUL_PRESS.get(), new Item.Properties()));

    // ---- Shadow: the chaos assassin's two machines, what goes into them and what they make.
    public static final RegistryObject<Block> SHADOW_LOOM = BLOCKS.register("shadow_loom", () -> shadowMachine(7));
    public static final RegistryObject<Block> PHANTOM_SPOOLER = BLOCKS.register("phantom_spooler", () -> shadowMachine(0));
    /** Never placed: ShadowMachineRenderer draws their models, moving, on the two machines. */
    public static final RegistryObject<Block> LOOM_SHUTTLE = BLOCKS.register("loom_shuttle",
            () -> new Block(BlockBehaviour.Properties.of().noOcclusion().noLootTable()));
    public static final RegistryObject<Block> SPOOLER_REEL = BLOCKS.register("spooler_reel",
            () -> new Block(BlockBehaviour.Properties.of().noOcclusion().noLootTable()));
    public static final RegistryObject<Block> SPOOLER_CRANK = BLOCKS.register("spooler_crank",
            () -> new Block(BlockBehaviour.Properties.of().noOcclusion().noLootTable()));
    public static final RegistryObject<Block> LOOM_SPOOL = BLOCKS.register("loom_spool",
            () -> new Block(BlockBehaviour.Properties.of().noOcclusion().noLootTable()));
    public static final RegistryObject<BlockEntityType<ShadowMachineBlockEntity>> SHADOW_MACHINE_ENTITY = BLOCK_ENTITIES.register("shadow_machine",
            () -> BlockEntityType.Builder.of(ShadowMachineBlockEntity::new, SHADOW_LOOM.get(), PHANTOM_SPOOLER.get()).build(null));
    public static final RegistryObject<MenuType<ShadowMachineMenu>> SHADOW_LOOM_MENU = MENUS.register("shadow_loom",
            () -> IForgeMenuType.create((id, inventory, extra) -> new ShadowMachineMenu(id, inventory, false)));
    public static final RegistryObject<MenuType<ShadowMachineMenu>> PHANTOM_SPOOLER_MENU = MENUS.register("phantom_spooler",
            () -> IForgeMenuType.create((id, inventory, extra) -> new ShadowMachineMenu(id, inventory, true)));
    public static final RegistryObject<Item> ENDER_SKIN = ITEMS.register("ender_skin", () -> new Item(new Item.Properties()));
    public static final RegistryObject<Item> CHAOS_CLOTH = ITEMS.register("chaos_cloth", () -> new Item(new Item.Properties()));
    public static final RegistryObject<Item> PHANTOM_WING = ITEMS.register("phantom_wing", () -> new Item(new Item.Properties()));
    public static final RegistryObject<Item> PHANTOM_THREAD = ITEMS.register("phantom_thread", () -> new Item(new Item.Properties()));
    public static final RegistryObject<Item> SHADOW_LOOM_ITEM = ITEMS.register("shadow_loom",
            () -> new BlockItem(SHADOW_LOOM.get(), new Item.Properties()));
    public static final RegistryObject<Item> PHANTOM_SPOOLER_ITEM = ITEMS.register("phantom_spooler",
            () -> new BlockItem(PHANTOM_SPOOLER.get(), new Item.Properties()));

    /** Not a full cube; the loom's threads glow a little while it weaves. */
    private static ShadowMachineBlock shadowMachine(int glow) {
        return new ShadowMachineBlock(BlockBehaviour.Properties.of().strength(2.5F).sound(SoundType.WOOD).noOcclusion()
                .lightLevel(state -> state.getValue(ShadowMachineBlock.LIT) ? glow : 0));
    }

    /** Not a full cube, and it glows while its fire burns. */
    private static Block machine() {
        return new BoneMachineBlock(BlockBehaviour.Properties.of().strength(3.5F).sound(SoundType.STONE).noOcclusion()
                .lightLevel(state -> state.getValue(BoneMachineBlock.LIT) ? 10 : 0));
    }

    public static final DeferredRegister<CreativeModeTab> TABS = DeferredRegister.create(Registries.CREATIVE_MODE_TAB, MODID);

    /** The mod's own creative tab, with Thor's Hammer as its icon. */
    public static final RegistryObject<CreativeModeTab> TAB = TABS.register("main",
            () -> CreativeModeTab.builder()
                    .title(Component.translatable("itemGroup.tinyrelics"))
                    .icon(() -> new ItemStack(TinyRelics.THOR_HAMMER.get()))
                    .displayItems((parameters, output) -> RelicTab.fill(output))
                    .build());

    /** A filler carrying a number; every cell of the tab needs a different one. */
    public static ItemStack filler(int code) {
        ItemStack stack = new ItemStack(TAB_FILLER.get());
        stack.getOrCreateTag().putInt("cell", code);
        return stack;
    }

    /** The number a filler carries, or -1 for anything that is not a filler. */
    public static int fillerCode(ItemStack stack) {
        return stack.is(TAB_FILLER.get()) && stack.hasTag() ? stack.getTag().getInt("cell") : -1;
    }

    public static final RegistryObject<Item> UNDEAD_STAFF = ITEMS.register("undead_staff",
            () -> new UndeadStaffItem(new Item.Properties().durability(2031).rarity(Rarity.EPIC).fireResistant()));

    public static final RegistryObject<EntityType<ThrownRelic>> THROWN_RELIC = ENTITIES.register("thrown_relic",
            () -> EntityType.Builder.<ThrownRelic>of(ThrownRelic::new, MobCategory.MISC)
                    .sized(0.6F, 0.6F)
                    .clientTrackingRange(8)
                    .updateInterval(1)
                    .noSave()
                    .build("thrown_relic"));

    // The no-argument constructor works on every Forge 47.x build, old and new.
    @SuppressWarnings({"removal", "deprecation"})
    public TinyRelics() {
        IEventBus modBus = FMLJavaModLoadingContext.get().getModEventBus();
        BLOCKS.register(modBus);
        BLOCK_ENTITIES.register(modBus);
        MENUS.register(modBus);
        ITEMS.register(modBus);
        ENTITIES.register(modBus);
        TABS.register(modBus);
        PARTICLES.register(modBus);
        Network.register();
        RelicConfig.load(FMLPaths.CONFIGDIR.get().resolve("tinyrelics.json"));
        DistExecutor.unsafeRunWhenOn(Dist.CLIENT, () -> () -> ClientSetup.init(modBus));
    }
}
