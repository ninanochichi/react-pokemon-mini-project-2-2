import { useState } from "react";
import styled from "styled-components";

const FlipImageContainer = styled.div`
  width: 192px;
  height: 192px;
  perspective: 1000px;
`;

const FlipInner = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.6s;
  transform: ${({ flipped }) => (flipped ? "rotateY(180deg)" : "rotateY(0)")};
`;

const Face = styled.img`
  width: 100%;
  height: 100%;
  position: absolute;
  backface-visibility: hidden;
`;

const Back = styled(Face)`
  transform: rotateY(180deg);
`;

const FlipButton = styled.button`
  margin-top: 16px;
  padding: 6px 14px;
  border-radius: 999px;
  font-weight: bold;
  background: black;
  color: white;
  cursor: pointer;
`;

function FlipCard({ frontImg, backImg }) {
  const [flipped, setFlipped] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);

  console.log("FlipCard 렌더링:", frontImg, backImg);

  return (
    <div className="flex flex-col items-center">
      <FlipImageContainer>
        <FlipInner flipped={flipped}>
          <Face src={frontImg} onLoad={() => setIsImageLoading(false)} />
          <Back src={backImg} onLoad={() => setIsImageLoading(false)} />
        </FlipInner>
      </FlipImageContainer>

      {isImageLoading && <p className="text-gray-500 mt-2">로딩 중...</p>}

      <FlipButton onClick={() => setFlipped((prev) => !prev)}>뒤집기</FlipButton>
    </div>
  );
}

export default React.memo(FlipCard);
