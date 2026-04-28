import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { PageInfo, XRanking, XRankingSeason, XRankingSeasonConnection, XRankingSeasonEdge } from '../../types.js';

/**
 * 8acd733f8a76bfc1f6ba5204cb67c64d840ec3a03e4b1bcdace02f8e2c79a8de XRanking_PastRankings_PaginationQuery
 *
 * query XRanking_PastRankings_PaginationQuery
 *
 * Generated 29/04/2026 from SplatNet 3 10.0.0-dfefd0af.
 */
interface XRanking_PastRankings_PaginationQuery_8acd733 {
    xRanking: /** XRanking */ OperationFieldType<'XRanking_PastRankings_PaginationQuery', 'xRanking', ({
        pastSeasons: /** XRankingSeasonConnection */ LinkedFieldType<XRanking, 'pastSeasons', {
            edges: /** XRankingSeasonEdge */ LinkedFieldType<XRankingSeasonConnection, 'edges', {
                cursor: XRankingSeasonEdge['cursor'];
                node: /** XRankingSeason */ LinkedFieldType<XRankingSeasonEdge, 'node', {
                    __typename: 'XRankingSeason';
                    id: XRankingSeason['id'];
                    endTime: XRankingSeason['endTime'];
                    name: XRankingSeason['name'];
                    startTime: XRankingSeason['startTime'];
                }, false>;
            }, true>;
            pageInfo: /** PageInfo */ LinkedFieldType<XRankingSeasonConnection, 'pageInfo', {
                endCursor: PageInfo['endCursor'];
                hasNextPage: PageInfo['hasNextPage'];
            }, false>;
        }, false>;
    }) & (/** LinkedHandle */ {})>;
}

export default XRanking_PastRankings_PaginationQuery_8acd733;
export { XRanking_PastRankings_PaginationQuery_8acd733 };
