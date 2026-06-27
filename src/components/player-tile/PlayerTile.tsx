import { useCallback, useMemo, useState } from 'react';
import { Tooltip } from 'react-tooltip';
import { HouseType, PlayerTileItem, TileItem } from '../../types';
import * as S from './styles';
import { HOUSE_TRACKS } from '../../store/data';
import { useGameStore } from '../../store/useGameStore';

type Props = {
  data: PlayerTileItem;
};

export const PlayerTile = ({ data }: Props) => {
  //   const [position, setPosition] = useState<number>(0);
  // console.log(position, 'position');

  const track = useMemo(() => HOUSE_TRACKS[data.house], [data.house]);
  const addToSquare = useGameStore((store) => store.addToSquare);
  const removeFromSquare = useGameStore(
    (store) => store.removeFromSquare
  );
  const removeFromHouse = useGameStore(
    (store) => store.removeFromHouse
  );
  const dice = useGameStore((store) => store.dice);
  const playerTileStates = useGameStore(
    (store) => store.playerTileStates
  );
  const setPosition = useGameStore((store) => store.setPosition);

  const playerTileState = useMemo(
    () => playerTileStates[data.house][data.id],
    [playerTileStates, data]
  );

  const playerTurn = useGameStore((store) => store.playerTurn);
  const checkPlayerCanPlay = useGameStore(
    (store) => store.checkPlayerCanPlay
  );
  const updatePlayerTurn = useGameStore(
    (store) => store.updatePlayerTurn
  );
  const setPlayerIsOut = useGameStore((store) => store.setIsOut);

  // console.log(dice, 'dice value');

  const canPlay = useMemo(() => {
    if (dice.value) {
      return checkPlayerCanPlay(data);
    }
    return false;
  }, [dice, playerTurn, checkPlayerCanPlay, data]);

  const handleClick = () => {
    const position = playerTileState.position;
    const actualDiceValue = position === 0 ? 1 : dice.value;
    if (position === 0) {
      removeFromHouse(data);
    } else {
      removeFromSquare(`${track[position]}`, data);
    }

    console.log(playerTileState, 'postision');
    const newPosition = position + actualDiceValue;
    const newSquareId = track[newPosition];
    addToSquare(newSquareId.toString(), data);
    setPosition(newPosition, data);
    updatePlayerTurn();
    setPlayerIsOut(data);
  };

  return (
    <>
      <Tooltip id="player-tile-tooltip" />
      <S.StyledPlayerTile
        disabled={!canPlay}
        onClick={handleClick}
        $house={data.house}
        data-tooltip-id="player-tile-tooltip"
        data-tooltip-content={
          canPlay ? 'click move this piece' : 'cannot move piece'
        }
      >
        <p>{data.id}</p>
      </S.StyledPlayerTile>
    </>
  );
};
