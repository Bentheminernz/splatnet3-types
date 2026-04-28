import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { BynameReward, CheckinHistory, ConsumingReward, Image, NameplateBackground, NameplateBackgroundReward } from '../../types.js';

/**
 * dc832041ee7c499cec8d5ea1f7042eb686792f8bfad5c8f5cd43c24a91f3d9ce CheckinQuery
 *
 * query CheckinQuery
 *
 * Generated 29/04/2026 from SplatNet 3 10.0.0-dfefd0af.
 */
interface CheckinQuery_dc83204 {
    checkinHistories: /** CheckinHistory */ OperationFieldType<'CheckinQuery', 'checkinHistories', {
        id: CheckinHistory['id'];
        checkinTime: CheckinHistory['checkinTime'];
        reward: /** unknown type */ LinkedFieldType<CheckinHistory, 'reward', ({
            __typename: string;
            id: CheckinHistory['reward']['id'];
        }) & (/** NameplateBackgroundReward */ {
            nameplateBackground: /** NameplateBackground */ LinkedFieldType<NameplateBackgroundReward, 'nameplateBackground', {
                id: NameplateBackground['id'];
                image: /** Image */ LinkedFieldType<NameplateBackground, 'image', {
                    url: Image['url'];
                }, false>;
            }, false>;
        }) & ({
            __typename: 'NameplateBackgroundReward';
        }) & (/** ConsumingReward */ {
            amount: ConsumingReward['amount'];
            image: /** Image */ LinkedFieldType<ConsumingReward, 'image', {
                url: Image['url'];
            }, false>;
            name: ConsumingReward['name'];
        }) & ({
            __typename: 'ConsumingReward';
        }) & (/** BynameReward */ {
            image: /** Image */ LinkedFieldType<BynameReward, 'image', {
                url: Image['url'];
            }, false>;
            name: BynameReward['name'];
        }) & ({
            __typename: 'BynameReward';
        }), false>;
        title: CheckinHistory['title'];
    }>[];
}

export default CheckinQuery_dc83204;
export { CheckinQuery_dc83204 };
