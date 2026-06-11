import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { LeagueMatchEvent, LeagueMatchRankingSeason, LeagueMatchRankingSeasonConnection, LeagueMatchRankingSeasonEdge, LeagueMatchRankingTimePeriod, LeagueMatchRankingTimePeriodGroup, LeagueMatchRankingTimePeriodGroupConnection, LeagueMatchRankingTimePeriodGroupEdge, LeagueMatchSetting, PageInfo, VsRule } from '../../types.js';

/**
 * bf5cefda9fb6a7511fe4620a0be0c7492ca56ae10f41790cf490bbe8904fefea EventMatchRankingQuery
 *
 * query EventMatchRankingQuery
 *
 * Generated 11/06/2026 from SplatNet 3 10.0.0-4787c271.
 */
type EventMatchRankingQuery_bf5cefd = ({
    leagueMatchRankingSeasons: /** LeagueMatchRankingSeasonConnection */ OperationFieldType<'EventMatchRankingQuery', 'leagueMatchRankingSeasons', {
        edges: /** LeagueMatchRankingSeasonEdge */ LinkedFieldType<LeagueMatchRankingSeasonConnection, 'edges', {
            cursor: LeagueMatchRankingSeasonEdge['cursor'];
            node: /** LeagueMatchRankingSeason */ LinkedFieldType<LeagueMatchRankingSeasonEdge, 'node', ({
                __typename: 'LeagueMatchRankingSeason';
                id: LeagueMatchRankingSeason['id'];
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
            }) & (/** LinkedHandle */ {}), false>;
        }, true>;
        pageInfo: /** PageInfo */ LinkedFieldType<LeagueMatchRankingSeasonConnection, 'pageInfo', {
            endCursor: PageInfo['endCursor'];
            hasNextPage: PageInfo['hasNextPage'];
        }, false>;
    }>;
}) & (/** LinkedHandle */ {});

export default EventMatchRankingQuery_bf5cefd;
export { EventMatchRankingQuery_bf5cefd };
