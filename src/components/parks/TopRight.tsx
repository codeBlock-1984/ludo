import { TileItem, TilesType } from '../../types';
import { House } from '../house/House';
import { Tiles } from '../tiles/Tiles';
import * as S from './styles';

const columnTiles = [
  new TileItem(14),
  new TileItem(15, 'yellow', 1),
  new TileItem(16),
  new TileItem(17),
  new TileItem(18),
  new TileItem(19),
] as TilesType;

const rowTiles = [
  new TileItem(20),
  new TileItem(21),
  new TileItem(22),
  new TileItem(23),
  new TileItem(24),
  new TileItem(25),
] as TilesType;

export const TopRight = () => {
  return (
    <S.TopRightWrapper>
      <div>
        <Tiles variant="column" tiles={columnTiles} />
        <House type="yellow" />
      </div>
      <Tiles variant="row" tiles={rowTiles} />
    </S.TopRightWrapper>
  );
};
