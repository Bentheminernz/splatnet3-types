import { LinkedFieldType, OperationFieldType, UnknownScalarType } from '../../generated-type-helpers.js';
import { Color, CurrentPlayer, Fest, FestPlayerResult, FestTeam, FestTeamResult, FestVoteConnection, Image } from '../../types.js';

/**
 * c674025bfebfeb092a818d636323b46298c43e6c965439c919a4ece610fb330e DetailFestRefethQuery
 *
 * query DetailFestRefethQuery
 *
 * Generated 29/04/2026 from SplatNet 3 10.0.0-dfefd0af.
 */
interface DetailFestRefethQuery_c674025 {
    currentPlayer: /** CurrentPlayer */ OperationFieldType<'DetailFestRefethQuery', 'currentPlayer', {
        name: CurrentPlayer['name'];
        userIcon: /** Image */ LinkedFieldType<CurrentPlayer, 'userIcon', {
            url: Image['url'];
        }, false>;
    }>;
    fest: /** unknown type */ OperationFieldType<'DetailFestRefethQuery', 'node', ({
        __typename: string;
        id: Fest['id'];
    }) & (/** Fest */ {
        endTime: Fest['endTime'];
        image: /** Image */ LinkedFieldType<Fest, 'image', {
            url: Image['url'];
        }, false>;
        isVotable: Fest['isVotable'];
        lang: Fest['lang'];
        myTeam: /** FestTeam */ LinkedFieldType<Fest, 'myTeam', {
            id: FestTeam['id'];
            color: /** Color */ LinkedFieldType<FestTeam, 'color', {
                r: Color['r'];
                g: Color['g'];
                b: Color['b'];
                a: Color['a'];
            }, false>;
            teamName: FestTeam['teamName'];
        }, false>;
        playerResult: /** FestPlayerResult */ LinkedFieldType<Fest, 'playerResult', {
            challengeContributionAverage: FestPlayerResult['challengeContributionAverage'];
            challengeContributionTotal: FestPlayerResult['challengeContributionTotal'];
            grade: FestPlayerResult['grade'];
            horagai: FestPlayerResult['horagai'];
            maxFestPower: FestPlayerResult['maxFestPower'];
            regularContributionAverage: FestPlayerResult['regularContributionAverage'];
            regularContributionTotal: FestPlayerResult['regularContributionTotal'];
            tricolorContributionAverage: FestPlayerResult['tricolorContributionAverage'];
            tricolorContributionEnabled: FestPlayerResult['tricolorContributionEnabled'];
            tricolorContributionTotal: FestPlayerResult['tricolorContributionTotal'];
        }, false>;
        startTime: Fest['startTime'];
        state: Fest['state'];
        teams: /** FestTeam */ LinkedFieldType<Fest, 'teams', {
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
            myVoteState: FestTeam['myVoteState'];
            preVotes: /** FestVoteConnection */ LinkedFieldType<FestTeam, 'preVotes', {
                totalCount: FestVoteConnection['totalCount'];
            }, false>;
            result: /** FestTeamResult */ LinkedFieldType<FestTeam, 'result', {
                __typename: 'FestTeamResult';
                challengeContributionPoint: FestTeamResult['challengeContributionPoint'];
                challengeContributionRatio: FestTeamResult['challengeContributionRatio'];
                horagaiPoint: FestTeamResult['horagaiPoint'];
                horagaiRatio: FestTeamResult['horagaiRatio'];
                isChallengeContributionRatioSecond: FestTeamResult['isChallengeContributionRatioSecond'];
                isChallengeContributionRatioTop: FestTeamResult['isChallengeContributionRatioTop'];
                isHoragaiRatioSecond: FestTeamResult['isHoragaiRatioSecond'];
                isHoragaiRatioTop: FestTeamResult['isHoragaiRatioTop'];
                isRegularContributionRatioSecond: FestTeamResult['isRegularContributionRatioSecond'];
                isRegularContributionRatioTop: FestTeamResult['isRegularContributionRatioTop'];
                isSecondWinner: FestTeamResult['isSecondWinner'];
                isTricolorContributionRatioSecond: FestTeamResult['isTricolorContributionRatioSecond'];
                isTricolorContributionRatioTop: FestTeamResult['isTricolorContributionRatioTop'];
                isVoteRatioSecond: FestTeamResult['isVoteRatioSecond'];
                isVoteRatioTop: FestTeamResult['isVoteRatioTop'];
                isWinner: FestTeamResult['isWinner'];
                regularContributionPoint: FestTeamResult['regularContributionPoint'];
                regularContributionRatio: FestTeamResult['regularContributionRatio'];
                totalPoint: FestTeamResult['totalPoint'];
                tricolorContributionPoint: FestTeamResult['tricolorContributionPoint'];
                tricolorContributionRatio: FestTeamResult['tricolorContributionRatio'];
                votePoint: FestTeamResult['votePoint'];
                voteRatio: FestTeamResult['voteRatio'];
            }, false>;
            role: FestTeam['role'];
            teamName: FestTeam['teamName'];
            votes: /** FestVoteConnection */ LinkedFieldType<FestTeam, 'votes', {
                totalCount: FestVoteConnection['totalCount'];
            }, false>;
        }, true>;
        title: Fest['title'];
        undecidedVotes: /** FestVoteConnection */ LinkedFieldType<Fest, 'undecidedVotes', {
            totalCount: FestVoteConnection['totalCount'];
        }, false>;
    }) & ({
        __typename: 'Fest';
    })>;
}

export default DetailFestRefethQuery_c674025;
export { DetailFestRefethQuery_c674025 };
