import { useMemo } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { TileItem } from '../../types';
import * as S from './styles';
import { PlayerTile } from '../player-tile/PlayerTile';

export const Tile = ({ data }: { data: TileItem }) => {
  const board = useGameStore((store) => store.board);

  // console.log(board, 'board');

  const playerTileItems = useMemo(() => {
    return board[`${data.id}`];
  }, [board, data.id]);

  if (data.id === 2) {
    console.log(playerTileItems, 'items >>>>>>');
  }

  return (
    <S.StyledTile $house={data.house} $display={data.display}>
      <p>{data.id}</p>
      {playerTileItems.map((item) => (
        <PlayerTile
          key={`tile-player-${item.house}-${item.id}`}
          data={item}
        />
      ))}
    </S.StyledTile>
  );
};
