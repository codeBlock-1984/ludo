import styled from 'styled-components';

export const StyledTiles = styled.div<{ $variant: 'column' | 'row' }>`
  display: flex;
  flex-direction: ${({ $variant }) => $variant};
`;
