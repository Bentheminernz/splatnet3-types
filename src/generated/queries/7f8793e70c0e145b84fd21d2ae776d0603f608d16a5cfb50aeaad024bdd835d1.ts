import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Image, PageInfo, SideOrderChip, SideOrderChipCategory, SideOrderTryPoint, SideOrderTryPointConnection, SideOrderTryPointEdge, SideOrderTryResult } from '../../types.js';

/**
 * 7f8793e70c0e145b84fd21d2ae776d0603f608d16a5cfb50aeaad024bdd835d1 SideOrderChallengeDetailPointContainerPaginationQuery
 *
 * query SideOrderChallengeDetailPointContainerPaginationQuery
 *
 * Generated 11/06/2026 from SplatNet 3 10.0.0-4787c271.
 */
interface SideOrderChallengeDetailPointContainerPaginationQuery_7f8793e {
    node: /** unknown type */ OperationFieldType<'SideOrderChallengeDetailPointContainerPaginationQuery', 'node', ({
        __typename: string;
        id: UnknownScalarType | null;
    }) & (/** SideOrderTryResult */ {
        points: /** SideOrderTryPointConnection */ LinkedFieldType<SideOrderTryResult, 'points', {
            edges: /** SideOrderTryPointEdge */ LinkedFieldType<SideOrderTryPointConnection, 'edges', {
                cursor: SideOrderTryPointEdge['cursor'];
                node: /** SideOrderTryPoint */ LinkedFieldType<SideOrderTryPointEdge, 'node', {
                    __typename: 'SideOrderTryPoint';
                    chip: /** SideOrderChip */ LinkedFieldType<SideOrderTryPoint, 'chip', {
                        id: SideOrderChip['id'];
                        chipCategory: /** SideOrderChipCategory */ LinkedFieldType<SideOrderChip, 'chipCategory', {
                            id: SideOrderChipCategory['id'];
                            image: /** Image */ LinkedFieldType<SideOrderChipCategory, 'image', {
                                url: Image['url'];
                            }, false>;
                        }, false>;
                        name: SideOrderChip['name'];
                    }, false>;
                    chipIndex: SideOrderTryPoint['chipIndex'];
                    kind: SideOrderTryPoint['kind'];
                    point: SideOrderTryPoint['point'];
                }, false>;
            }, true>;
            pageInfo: /** PageInfo */ LinkedFieldType<SideOrderTryPointConnection, 'pageInfo', {
                endCursor: PageInfo['endCursor'];
                hasNextPage: PageInfo['hasNextPage'];
            }, false>;
        }, false>;
    }) & (/** LinkedHandle */ {}) & ({
        __typename: 'SideOrderTryResult';
    })>;
}

export default SideOrderChallengeDetailPointContainerPaginationQuery_7f8793e;
export { SideOrderChallengeDetailPointContainerPaginationQuery_7f8793e };
