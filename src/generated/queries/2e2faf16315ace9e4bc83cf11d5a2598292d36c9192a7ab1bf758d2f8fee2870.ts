import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Color, CurrentPlayer, Fest, FestConnection, FestEdge, FestPlayerResult, FestTeam, FestTeamResult, Image, PageInfo } from '../../types.js';

/**
 * 2e2faf16315ace9e4bc83cf11d5a2598292d36c9192a7ab1bf758d2f8fee2870 FestRecordQuery
 *
 * query FestRecordQuery
 *
 * Generated 26/12/2026 from SplatNet 3 10.0.0-d15503c4.
 */
type FestRecordQuery_2e2faf1 = ({
    currentPlayer: /** CurrentPlayer */ OperationFieldType<'FestRecordQuery', 'currentPlayer', {
        name: CurrentPlayer['name'];
        userIcon: /** Image */ LinkedFieldType<CurrentPlayer, 'userIcon', {
            url: Image['url'];
        }, false>;
    }>;
    festRecords: /** FestConnection */ OperationFieldType<'FestRecordQuery', 'festRecords', {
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

export default FestRecordQuery_2e2faf1;
export { FestRecordQuery_2e2faf1 };
