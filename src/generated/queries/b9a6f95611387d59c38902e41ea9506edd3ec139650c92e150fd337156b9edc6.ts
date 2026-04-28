import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { BynameReward, CheckinHistory, ConsumingReward, CreateCheckinHistoryPayload, Image, NameplateBackground, NameplateBackgroundReward, UserError } from '../../types.js';

/**
 * b9a6f95611387d59c38902e41ea9506edd3ec139650c92e150fd337156b9edc6 CheckinWithQRCodeMutation
 *
 * mutation CheckinWithQRCodeMutation
 *
 * Generated 29/04/2026 from SplatNet 3 10.0.0-dfefd0af.
 */
interface CheckinWithQRCodeMutation_b9a6f95 {
    createCheckinHistory: /** CreateCheckinHistoryPayload */ OperationFieldType<'CheckinWithQRCodeMutation', 'createCheckinHistory', {
        event: /** CheckinHistory */ LinkedFieldType<CreateCheckinHistoryPayload, 'event', {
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
        }, false>;
        userErrors: /** UserError */ LinkedFieldType<CreateCheckinHistoryPayload, 'userErrors', {
            code: UserError['code'];
        }, true>;
    }>;
}

export default CheckinWithQRCodeMutation_b9a6f95;
export { CheckinWithQRCodeMutation_b9a6f95 };
