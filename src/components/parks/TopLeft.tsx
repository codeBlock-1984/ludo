import { TileItem, TilesType } from '../../types';
import { House } from '../house/House';
import { Tiles } from '../tiles/Tiles';
import * as S from './styles';

const rowTiles = [
  new TileItem(1),
  new TileItem(2, 'red', 1),
  new TileItem(3),
  new TileItem(4),
  new TileItem(5),
  new TileItem(6),
] as TilesType;

const columnTiles = [
  new TileItem(12),
  new TileItem(11),
  new TileItem(10),
  new TileItem(9),
  new TileItem(8),
  new TileItem(7),
] as TilesType;

export const TopLeft = () => {
  return (
    <S.TopLeftWrapper>
      <div>
        <House type="red" />
        <Tiles variant="row" tiles={rowTiles} />
      </div>
      <Tiles variant="column" tiles={columnTiles} />
    </S.TopLeftWrapper>
  );
};
