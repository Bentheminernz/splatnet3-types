import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Image, SpecialWeapon, SubWeapon, Weapon, WeaponConnection, WeaponPowerOrder, WeaponRecordStats } from '../../types.js';

/**
 * 2c759023cc7ea32b7ebddd6fd9b7995313cf08442b2f1f7285a766e75822b40a WeaponCollectionRefetchQuery
 *
 * query WeaponCollectionRefetchQuery
 *
 * Generated 11/06/2026 from SplatNet 3 10.0.0-4787c271.
 */
interface WeaponCollectionRefetchQuery_2c75902 {
    weaponRecords: /** WeaponConnection */ OperationFieldType<'WeaponCollectionRefetchQuery', 'weapons', {
        nodes: /** Weapon */ LinkedFieldType<WeaponConnection, 'nodes', {
            id: Weapon['id'];
            image2d: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            image2dThumbnail: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            image3d: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            image3dThumbnail: /** Image */ LinkedFieldType<Weapon, 'image', {
                url: Image['url'];
            }, false>;
            name: Weapon['name'];
            specialWeapon: /** SpecialWeapon */ LinkedFieldType<Weapon, 'specialWeapon', {
                id: SpecialWeapon['id'];
                image: /** Image */ LinkedFieldType<SpecialWeapon, 'image', {
                    url: Image['url'];
                }, false>;
                name: SpecialWeapon['name'];
            }, false>;
            stats: /** WeaponRecordStats */ LinkedFieldType<Weapon, 'stats', {
                __typename: 'WeaponRecordStats';
                currentWeaponPowerOrder: /** WeaponPowerOrder */ LinkedFieldType<WeaponRecordStats, 'currentWeaponPowerOrder', {
                    id: WeaponPowerOrder['id'];
                    weaponPower: WeaponPowerOrder['weaponPower'];
                }, false>;
                expToLevelUp: WeaponRecordStats['expToLevelUp'];
                lastUsedTime: WeaponRecordStats['lastUsedTime'];
                level: WeaponRecordStats['level'];
                maxWeaponPower: WeaponRecordStats['maxWeaponPower'];
                paint: WeaponRecordStats['paint'];
                vibes: WeaponRecordStats['vibes'];
                win: WeaponRecordStats['win'];
            }, false>;
            subWeapon: /** SubWeapon */ LinkedFieldType<Weapon, 'subWeapon', {
                id: SubWeapon['id'];
                image: /** Image */ LinkedFieldType<SubWeapon, 'image', {
                    url: Image['url'];
                }, false>;
                name: SubWeapon['name'];
            }, false>;
            weaponId: Weapon['weaponId'];
        }, true>;
    }>;
}

export default WeaponCollectionRefetchQuery_2c75902;
export { WeaponCollectionRefetchQuery_2c75902 };
