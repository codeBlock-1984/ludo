import styled from 'styled-components';

export const TopLeftWrapper = styled.div`
  display: flex;
`;

export const TopRightWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;

  > div {
    display: flex;
  }
`;

export const BottomLeftWrapper = styled.div`
  display: flex;
  align-items: flex-end;
`;

export const BottomRightWrapper = styled.div`
  display: flex;
  align-items: flex-end;

  > div {
    display: flex;
    flex-direction: column;
  }
`;
