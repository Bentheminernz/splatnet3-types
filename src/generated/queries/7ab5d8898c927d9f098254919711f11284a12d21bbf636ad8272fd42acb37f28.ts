import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Color, CurrentPlayer, Fest, FestConnection, FestEdge, FestPlayerResult, FestTeam, FestTeamResult, Image, PageInfo } from '../../types.js';

/**
 * 7ab5d8898c927d9f098254919711f11284a12d21bbf636ad8272fd42acb37f28 FestRecordPaginationQuery
 *
 * query FestRecordPaginationQuery
 *
 * Generated 11/06/2026 from SplatNet 3 10.0.0-4787c271.
 */
type FestRecordPaginationQuery_7ab5d88 = ({
    currentPlayer: /** CurrentPlayer */ OperationFieldType<'FestRecordPaginationQuery', 'currentPlayer', {
        name: CurrentPlayer['name'];
        userIcon: /** Image */ LinkedFieldType<CurrentPlayer, 'userIcon', {
            url: Image['url'];
        }, false>;
    }>;
    festRecords: /** FestConnection */ OperationFieldType<'FestRecordPaginationQuery', 'festRecords', {
        edges: /** FestEdge */ LinkedFieldType<FestConnection, 'edges', {
            cursor: FestEdge['cursor'];
            node: /** Fest */ LinkedFieldType<FestEdge, 'node', {
                __typename: 'Fest';
                id: Fest['id'];
                endTime: Fest['endTime'];
                image: /** Image */ LinkedFieldType<Fest, 'image', {
                    url: Image['url'];
                }, false>;
                lang: Fest['lang'];
                myTeam: /** FestTeam */ LinkedFieldType<Fest, 'myTeam', {
                    id: FestTeam['id'];
                    color: /** Color */ LinkedFieldType<FestTeam, 'color', {
                        r: Color['r'];
                        g: Color['g'];
                        b: Color['b'];
                        a: Color['a'];
                    }, false>;
                    image: /** Image */ LinkedFieldType<FestTeam, 'image', {
                        url: Image['url'];
                    }, false>;
                    teamName: FestTeam['teamName'];
                }, false>;
                playerResult: /** FestPlayerResult */ LinkedFieldType<Fest, 'playerResult', {
                    grade: FestPlayerResult['grade'];
                }, false>;
                startTime: Fest['startTime'];
                state: Fest['state'];
                teams: /** FestTeam */ LinkedFieldType<Fest, 'teams', {
                    id: FestTeam['id'];
                    result: /** FestTeamResult */ LinkedFieldType<FestTeam, 'result', {
                        isWinner: FestTeamResult['isWinner'];
                    }, false>;
                    teamName: FestTeam['teamName'];
                }, true>;
                title: Fest['title'];
            }, false>;
        }, true>;
        pageInfo: /** PageInfo */ LinkedFieldType<FestConnection, 'pageInfo', {
            endCursor: PageInfo['endCursor'];
            hasNextPage: PageInfo['hasNextPage'];
        }, false>;
    }>;
}) & (/** LinkedHandle */ {});

export default FestRecordPaginationQuery_7ab5d88;
export { FestRecordPaginationQuery_7ab5d88 };
