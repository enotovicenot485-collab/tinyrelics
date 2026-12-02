package dev.tinyrelics;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import net.minecraft.ChatFormatting;
import net.minecraft.network.chat.Component;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.world.entity.Entity;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.item.ArmorItem;
import net.minecraft.world.item.ArmorMaterial;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.TooltipFlag;

/** One piece of the Sky Archer armor. The four pieces together give 15 armor points. */
public class ArcherArmorItem extends ArmorItem {
    public ArcherArmorItem(Type type, Properties properties) {
        super(TinyRelics.ARCHER_MATERIAL, type, properties.durability(type.getDurability(33)));
    }

    @Override
    public ResourceLocation getArmorTexture(ItemStack stack, Entity entity, EquipmentSlot slot, ArmorMaterial.Layer layer, boolean innerModel) {
        return ResourceLocation.fromNamespaceAndPath(TinyRelics.MODID, animatedTexture(entity, slot));
    }

    /** Animated diffuse texture: deliberately visible even if a shader skips the glow layer. */
    private static String animatedTexture(Entity entity, EquipmentSlot slot) {
        String base = "textures/models/armor/archer_" + slot.getName();
        if (entity == null) return base + ".png";
        int cycle = Math.floorMod(entity.tickCount + 13 * slot.ordinal(), 64);
        return cycle < 30 ? base + "_shine_" + (cycle / 5) + ".png" : base + ".png";
    }

    @Override
    public void appendHoverText(ItemStack stack, Item.TooltipContext context, List<Component> tooltip, TooltipFlag flag) {
        tooltip.add(Component.translatable("item.tinyrelics.archer_armor.tooltip").withStyle(ChatFormatting.GOLD));
    }
}
