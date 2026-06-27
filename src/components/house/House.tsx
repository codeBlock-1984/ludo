import { useGameStore } from '../../store/useGameStore';
import { HouseType } from '../../types';
import { getColor } from '../../utils/colors';
import { PlayerTile } from '../player-tile/PlayerTile';
import * as S from './styles';

export const House = ({ type }: { type: HouseType }) => {
  const houses = useGameStore((store) => store.houses);

  return (
    <S.StyledHouse $color={getColor(type)}>
      <div>
        {houses[type].map((item) => (
          <div key={`house-player-${item.id}`}>
            <PlayerTile data={item} />
          </div>
        ))}
      </div>
    </S.StyledHouse>
  );
};
