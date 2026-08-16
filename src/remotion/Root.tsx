import React from 'react';
import { Composition } from 'remotion';
import { CanisVisionShowcase } from './CanisVisionShowcase';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CanisVisionShowcase"
        component={CanisVisionShowcase}
        durationInFrames={270} // 9 seconds @ 30fps (fast, punchy, zero fluff)
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
