import { TileItem, TilesType } from '../../types';
import { Tile } from '../tile/Tile';
import * as S from './styles';

type Props = {
  variant: 'row' | 'column';
  tiles: TilesType;
};

export const Tiles = ({ variant, tiles }: Props) => {
  return (
    <S.StyledTiles $variant={variant}>
      {tiles.map((tile) => (
        <Tile key={tile.id} data={tile} />
      ))}
    </S.StyledTiles>
  );
};
