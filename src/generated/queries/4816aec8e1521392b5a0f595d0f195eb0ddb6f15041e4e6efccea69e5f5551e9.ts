import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { LeagueMatchEvent, LeagueMatchRankingSeason, LeagueMatchRankingTimePeriod, LeagueMatchRankingTimePeriodGroup, LeagueMatchRankingTimePeriodGroupConnection, LeagueMatchRankingTimePeriodGroupEdge, LeagueMatchSetting, PageInfo, VsRule } from '../../types.js';

/**
 * 4816aec8e1521392b5a0f595d0f195eb0ddb6f15041e4e6efccea69e5f5551e9 EventMatchRankingSeasonPaginationQuery
 *
 * query EventMatchRankingSeasonPaginationQuery
 *
 * Generated 11/06/2026 from SplatNet 3 10.0.0-4787c271.
 */
interface EventMatchRankingSeasonPaginationQuery_4816aec {
    node: /** unknown type */ OperationFieldType<'EventMatchRankingSeasonPaginationQuery', 'node', ({
        __typename: string;
        id: UnknownScalarType | null;
    }) & (/** LeagueMatchRankingSeason */ {
        leagueMatchRankingTimePeriodGroups: /** LeagueMatchRankingTimePeriodGroupConnection */ LinkedFieldType<LeagueMatchRankingSeason, 'leagueMatchRankingTimePeriodGroups', {
            edges: /** LeagueMatchRankingTimePeriodGroupEdge */ LinkedFieldType<LeagueMatchRankingTimePeriodGroupConnection, 'edges', {
                cursor: LeagueMatchRankingTimePeriodGroupEdge['cursor'];
                node: /** LeagueMatchRankingTimePeriodGroup */ LinkedFieldType<LeagueMatchRankingTimePeriodGroupEdge, 'node', {
                    __typename: 'LeagueMatchRankingTimePeriodGroup';
                    id: LeagueMatchRankingTimePeriodGroup['id'];
                    leagueMatchSetting: /** LeagueMatchSetting */ LinkedFieldType<LeagueMatchRankingTimePeriodGroup, 'leagueMatchSetting', {
                        leagueMatchEvent: /** LeagueMatchEvent */ LinkedFieldType<LeagueMatchSetting, 'leagueMatchEvent', {
                            id: LeagueMatchEvent['id'];
                            name: LeagueMatchEvent['name'];
                        }, false>;
                        vsRule: /** VsRule */ LinkedFieldType<LeagueMatchSetting, 'vsRule', {
                            id: VsRule['id'];
                            name: VsRule['name'];
                            rule: VsRule['rule'];
                        }, false>;
                    }, false>;
                    timePeriods: /** LeagueMatchRankingTimePeriod */ LinkedFieldType<LeagueMatchRankingTimePeriodGroup, 'timePeriods', {
                        id: LeagueMatchRankingTimePeriod['id'];
                        endTime: LeagueMatchRankingTimePeriod['endTime'];
                        startTime: LeagueMatchRankingTimePeriod['startTime'];
                    }, true>;
                }, false>;
            }, true>;
            pageInfo: /** PageInfo */ LinkedFieldType<LeagueMatchRankingTimePeriodGroupConnection, 'pageInfo', {
                endCursor: PageInfo['endCursor'];
                hasNextPage: PageInfo['hasNextPage'];
            }, false>;
        }, false>;
        seasonName: LeagueMatchRankingSeason['seasonName'];
    }) & (/** LinkedHandle */ {}) & ({
        __typename: 'LeagueMatchRankingSeason';
    })>;
}

export default EventMatchRankingSeasonPaginationQuery_4816aec;
export { EventMatchRankingSeasonPaginationQuery_4816aec };
