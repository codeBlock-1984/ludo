import { ReactNode, useState } from 'react';
import Dice from 'react-dice-roll';
import * as S from './styles';
import { HouseType, Player } from '../../types';
import { getPlayerName } from '../../utils/colors';
import { useGameStore } from '../../store/useGameStore';

const PlayerInfo = ({
  player,
  houses,
}: {
  player: Player;
  houses: HouseType[];
}) => {
  return (
    <S.PlayerInfo $player={player}>
      <h6>{getPlayerName(player)}</h6>
      <div>
        {houses.map((house) => (
          <S.PlayerHouse
            key={`player-info-${house}`}
            $house={house}
          />
        ))}
      </div>
    </S.PlayerInfo>
  );
};

export const GameInfo = () => {
  const playerOne = useGameStore((store) => store.playerOne);
  const playerTwo = useGameStore((store) => store.playerTwo);
  const playerTurn = useGameStore((store) => store.playerTurn);
  const getPlayerTurnHouses = useGameStore(
    (store) => store.getPlayerTurnHouses
  );
  const setDiceValue = useGameStore((store) => store.setDiceValue);
  const dice = useGameStore((store) => store.dice);

  console.log(playerTurn, 'player info turn');

  const handleRoll = (value: any) => {
    console.log(value, 'ss');
    setDiceValue(value);
  };

  return (
    <S.Wrapper>
      <S.TopBar>
        <PlayerInfo player={Player.PLAYER_ONE} houses={playerOne} />
        <PlayerInfo player={Player.PLAYER_TWO} houses={playerTwo} />
      </S.TopBar>

      <S.YourTurn>
        <p className="label">You Turn</p>
        <S.YourTurnPlayer $houses={getPlayerTurnHouses()}>
          {getPlayerName(playerTurn)}
        </S.YourTurnPlayer>
      </S.YourTurn>

      <S.DiceContainer $isStale={dice.stale}>
        <Dice size={120} onRoll={handleRoll} disabled={!dice.stale} />
        <p className="label">
          {dice.stale
            ? 'Dice is stale. Click to roll'
            : 'Dice is hot!!'}
        </p>
      </S.DiceContainer>
    </S.Wrapper>
  );
};
