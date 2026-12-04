package dev.tinyrelics.client;

import java.util.EnumMap;
import net.minecraft.client.model.HumanoidModel;
import net.minecraft.client.model.geom.PartPose;
import net.minecraft.client.model.geom.builders.CubeListBuilder;
import net.minecraft.client.model.geom.builders.LayerDefinition;
import net.minecraft.client.model.geom.builders.MeshDefinition;
import net.minecraft.client.model.geom.builders.PartDefinition;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.entity.LivingEntity;

/** Each piece is attached to the corresponding animated humanoid limb. */
public final class CelestialArcherModel {
    private static final EnumMap<EquipmentSlot, HumanoidModel<LivingEntity>> MODELS = new EnumMap<>(EquipmentSlot.class);
    private static final int GOLD = 0, IVORY = 1, LEATHER = 2, SILK = 3, PEARL = 4;

    private CelestialArcherModel() {}

    public static HumanoidModel<LivingEntity> get(EquipmentSlot slot, LivingEntity wearer) {
        var model = MODELS.computeIfAbsent(slot, CelestialArcherModel::bake);
        if (slot == EquipmentSlot.HEAD) {
            model.head.getChild("halo").yRot = (wearer.tickCount % 240) * ((float) Math.PI / 120);
        }
        return model;
    }

    private static PartDefinition pivot(PartDefinition parent, String name, float x, float y, float z, float roll) {
        return parent.addOrReplaceChild(name, CubeListBuilder.create(), PartPose.offsetAndRotation(x, y, z, 0, 0, roll));
    }

    /** Box centred on x and z, starting at y. Each material occupies a tile in the atlas. */
    private static void box(PartDefinition parent, String name, int material, float x, float y, float z,
                            float width, float height, float depth) {
        parent.addOrReplaceChild(name, CubeListBuilder.create().texOffs((material % 2) * 48, (material / 2) * 24)
                .addBox(-width / 2, 0, -depth / 2, width, height, depth), PartPose.offset(x, y, z));
    }

    private static HumanoidModel<LivingEntity> bake(EquipmentSlot slot) {
        MeshDefinition mesh = new MeshDefinition();
        var root = mesh.getRoot();
        var head = pivot(root, "head", 0, 0, 0, 0);
        pivot(root, "hat", 0, 0, 0, 0);
        var body = pivot(root, "body", 0, 0, 0, 0);
        if (slot == EquipmentSlot.HEAD) helmet(head);
        if (slot == EquipmentSlot.CHEST) cuirass(body);
        for (int side : new int[]{-1, 1}) {
            String limb = side < 0 ? "right" : "left";
            var arm = pivot(root, limb + "_arm", side * 5, 2, 0, 0);
            var leg = pivot(root, limb + "_leg", side * 1.9F, 12, 0, 0);
            if (slot == EquipmentSlot.CHEST) arm(arm, side);
            if (slot == EquipmentSlot.LEGS || slot == EquipmentSlot.FEET) {
                // In the standing pose inflated legs overlap at the inseam.
                var plate = pivot(leg, "plate", 0, side * 0.065F, side * 0.085F, 0);
                if (slot == EquipmentSlot.LEGS) leg(plate, side);
                else boot(plate);
            }
        }
        return new HumanoidModel<>(LayerDefinition.create(mesh, 96, 72).bakeRoot());
    }

    private static void helmet(PartDefinition head) {
        box(head, "crown", GOLD, 0, -8.8F, 0, 9.3F, 3, 9.3F);
        box(head, "crest", IVORY, 0, -9, -0.5F, 2, 1, 8);
        box(head, "brow", GOLD, 0, -6.5F, -4.7F, 2, 2, 1);
        box(head, "nape", GOLD, 0, -5.85F, 4, 9, 5, 1.4F);
        for (int s : new int[]{-1, 1}) {
            box(head, "cheek" + s, GOLD, s * 4.2F, -6, 0, 1.2F, 5.7F, 8.5F);
            for (int i = 0; i < 3; i++) {
                var plume = pivot(head, "plume" + s + "_" + i, s * 4.5F, -5 - i, i - 1, s * (0.95F - i * 0.19F));
                box(plume, "vane", IVORY, 0, -3 - i, 0, 1.6F, 3 + i, 1.2F);
                box(plume, "point", PEARL, 0, -4 - i, 0, 0.9F, 1.2F, 1);
            }
        }
        var halo = pivot(head, "halo", 0, -13, 0, 0);
        // Contiguous strips give the ring a stepped silhouette without overlapping top faces.
        for (int row = -9; row < 9; row++) {
            float z = (row + 0.5F) * 0.5F;
            float outer = halfChord(4.6F, z);
            float inner = halfChord(3.65F, z);
            if (inner == 0) {
                box(halo, "bar" + row, GOLD, 0, 0, z, outer * 2, 0.8F, 0.5F);
            } else {
                for (int side : new int[]{-1, 1}) {
                    box(halo, "arc" + row + "_" + side, GOLD, side * (outer + inner) / 2, 0, z,
                            outer - inner, 0.8F, 0.5F);
                }
            }
        }
        for (int side : new int[]{-1, 1}) {
            box(halo, "pearl_x" + side, PEARL, side * 4.15F, -0.3F, 0, 1.15F, 1.4F, 0.85F);
            box(halo, "pearl_z" + side, PEARL, 0, -0.3F, side * 4.15F, 0.85F, 1.4F, 1.15F);
        }
    }

    private static float halfChord(float radius, float z) {
        return Math.round(Math.sqrt(Math.max(0, radius * radius - z * z)) * 4) / 4.0F;
    }

    private static void cuirass(PartDefinition body) {
        box(body, "plate", IVORY, 0, 0, 0, 8.9F, 11.6F, 5.3F);
        box(body, "belt", LEATHER, 0, 9.2F, 0, 9.3F, 2.7F, 5.7F);
        for (int s : new int[]{-1, 1}) {
            var collar = pivot(body, "collar" + s, s * 2.3F, 0, -2.9F + s * 0.08F, s * 0.55F);
            box(collar, "braid", GOLD, 0, 0, 0, 1.25F, 4.9F, 0.9F);
            var inlay = pivot(body, "inlay" + s, s * 3.4F, 4.3F, -2.7F, s * 0.51F);
            box(inlay, "fluting", PEARL, 0, 0, 0, 0.8F, 4.3F, 0.45F);
            wing(body, s);
        }
        box(body, "pendant", PEARL, 0, 3.7F, -3.2F, 1.1F, 1.4F, 0.8F);
        box(body, "buckle", GOLD, 0, 9, -3, 2.8F, 2.8F, 1);
        box(body, "buckle_pearl", PEARL, 0, 9.7F, -3.55F, 1.2F, 1.2F, 0.5F);
        var quiver = pivot(body, "quiver", 0.4F, 1, 5.2F, 0.30F);
        box(quiver, "case", LEATHER, 0, 0, 0, 3.8F, 9, 3.1F);
        box(quiver, "lip", GOLD, 0, -0.45F, 0, 4.2F, 1.25F, 3.5F);
        box(quiver, "heel", GOLD, 0, 8.3F, 0, 3.9F, 1, 3.2F);
        box(quiver, "clasp", GOLD, 0, 3, 1.65F, 1.6F, 1.6F, 0.7F);
        for (int i = -1; i <= 1; i++) {
            var arrow = pivot(quiver, "arrow" + (i + 1), i, 0, i == 0 ? 0.6F : -0.3F, i * 0.12F);
            float top = -4.5F - (i + 1) * 0.5F;
            box(arrow, "shaft", GOLD, 0, top + 0.25F, 0, 0.5F, -top, 0.5F);
            box(arrow, "fletching", IVORY, 0, top, 0, 1.2F, 2.1F, 0.8F);
        }
    }

    private static void wing(PartDefinition body, int s) {
        var wing = body.addOrReplaceChild("wing" + s, CubeListBuilder.create(),
                PartPose.offsetAndRotation(s * 2, 3.6F, 3.4F, 0.06F, -s * 0.28F, 0));
        var ridge = pivot(wing, "ridge", 0, 0, 0, s * 0.96F);
        box(ridge, "spar", GOLD, 0, -9.5F, 0, 1.8F, 10, 2);
        // Long flight feathers fan from a rising ridge. The coverts overlap their roots.
        for (int i = 0; i < 6; i++) {
            float x = s * (1.1F + i * 1.35F);
            float y = -0.8F - i * 0.94F;
            var feather = pivot(wing, "primary" + i, x, y, i * 0.14F, -s * (0.09F + i * 0.09F));
            float length = 10.2F + (float) Math.sin(i * Math.PI / 5) * 2.8F - i * 0.5F;
            box(feather, "vane", IVORY, 0, 0, 0, 2.35F, length - 2, 1.25F);
            box(feather, "taper", IVORY, 0, length - 2, 0, 1.9F, 1.5F, 1.1F);
            box(feather, "point", PEARL, 0, length - 0.5F, 0, 1, 1.4F, 0.85F);
            box(feather, "covert", PEARL, 0, -0.25F, 0.55F, 2.5F, length * 0.48F, 1.3F);
            box(feather, "covert_tip", IVORY, 0, length * 0.48F - 0.25F, 0.55F, 1.65F, 1.65F, 1.05F);
        }
    }

    private static void arm(PartDefinition arm, int s) {
        box(arm, "rerebrace", IVORY, s, -1.6F, 0, 4.6F, 10.3F, 4.6F);
        box(arm, "pauldron_rim", GOLD, s, 0, 0, 6, 1.3F, 6);
        box(arm, "pauldron", IVORY, s, -2.2F, 0, 5.8F, 2.3F, 5.8F);
        box(arm, "cap", PEARL, s, -2.9F, 0, 4.5F, 1, 4.5F);
        box(arm, "bracer", GOLD, s, 5.3F, 0, 4.95F, 1.5F, 4.95F);
        box(arm, "cuff", GOLD, s, 8.1F, 0, 4.95F, 1.1F, 4.95F);
    }

    private static void leg(PartDefinition leg, int s) {
        box(leg, "chausses", SILK, 0, 0, 0, 4.4F, 11.5F, 4.5F);
        var skirt = pivot(leg, "skirt", s * 0.35F, 0, -2.6F, -s * 0.13F);
        box(skirt, "edging", GOLD, 0, -0.2F, 0, 3.8F, 6.4F, 1);
        box(skirt, "silk", IVORY, 0, -0.05F, -0.5F, 2.8F, 5.9F, 0.6F);
        box(skirt, "tip", GOLD, 0, 6.2F, 0, 1.9F, 1.2F, 1);
    }

    private static void boot(PartDefinition leg) {
        box(leg, "greave", IVORY, 0, 6.2F, 0, 4.8F, 5.6F, 5);
        box(leg, "knee_band", GOLD, 0, 6, 0, 5, 1.25F, 5.2F);
        box(leg, "toe", PEARL, 0, 10, -0.65F, 4.9F, 1.67F, 6);
        box(leg, "sole", GOLD, 0, 11.65F, -0.5F, 5, 0.7F, 6.1F);
    }
}
