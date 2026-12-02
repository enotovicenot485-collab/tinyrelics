package dev.tinyrelics;

import net.minecraft.resources.ResourceLocation;
import net.minecraft.world.entity.Entity;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.item.ArmorItem;
import net.minecraft.world.item.ArmorMaterials;
import net.minecraft.world.item.ArmorMaterial;
import net.minecraft.world.item.ItemStack;

public final class CelestialArcherArmorItem extends ArmorItem {
    public CelestialArcherArmorItem(Type type, Properties properties) {
        super(ArmorMaterials.DIAMOND, type, properties.durability(type.getDurability(33)));
    }

    private static final ResourceLocation TEXTURE = ResourceLocation.fromNamespaceAndPath(
            TinyRelics.MODID, "textures/models/armor/celestial_archer.png");

    @Override
    public ResourceLocation getArmorTexture(ItemStack stack, Entity entity, EquipmentSlot slot, ArmorMaterial.Layer layer, boolean innerModel) {
        return TEXTURE;
    }
}
