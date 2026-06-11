import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Challenge, ChallengeHome, ChallengeJourney, GearReward, Image } from '../../types.js';

/**
 * 10f2d2907537c27dd1e941bf74d2dd111a26acfd859d3ed8ef4735bef1928b11 JourneyRefetchQuery
 *
 * query JourneyRefetchQuery
 *
 * Generated 11/06/2026 from SplatNet 3 10.0.0-4787c271.
 */
interface JourneyRefetchQuery_10f2d29 {
    challengeInfo: /** ChallengeHome */ OperationFieldType<'JourneyRefetchQuery', 'challenge', ({
        currentPaintPoint: ChallengeHome['currentPaintPoint'];
        state: ChallengeHome['state'];
    }) & (/** ClientExtension */ unknown)>;
    journey: /** unknown type */ OperationFieldType<'JourneyRefetchQuery', 'node', ({
        __typename: string;
        id: ChallengeJourney['id'];
    }) & (/** ChallengeJourney */ {
        challenges: /** Challenge */ LinkedFieldType<ChallengeJourney, 'challenges', {
            id: Challenge['id'];
            challengeNumber: Challenge['challengeNumber'];
            goalPoint: Challenge['goalPoint'];
            image: /** Image */ LinkedFieldType<Challenge, 'image', {
                url: Image['url'];
            }, false>;
            isSupported: Challenge['isSupported'];
            name: Challenge['name'];
        }, true>;
        desc: ChallengeJourney['desc'];
        gratitude: ChallengeJourney['gratitude'];
        image: /** Image */ LinkedFieldType<ChallengeJourney, 'image', {
            url: Image['url'];
        }, false>;
        name: ChallengeJourney['name'];
        reward: /** GearReward */ LinkedFieldType<ChallengeJourney, 'reward', {
            id: GearReward['id'];
            gear: /** unknown type */ LinkedFieldType<GearReward, 'gear', {
                __typename: string;
                image: /** Image */ LinkedFieldType<GearReward['gear'], 'image', {
                    url: Image['url'];
                }, false>;
                name: GearReward['gear']['name'];
            }, false>;
        }, false>;
        state: ChallengeJourney['state'];
        subName: ChallengeJourney['subName'];
    }) & ({
        __typename: 'ChallengeJourney';
    })>;
}

export default JourneyRefetchQuery_10f2d29;
export { JourneyRefetchQuery_10f2d29 };
