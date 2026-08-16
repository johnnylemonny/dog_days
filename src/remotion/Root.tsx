import React from 'react';
import { Composition } from 'remotion';
import { CanisVisionShowcase } from './CanisVisionShowcase';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CanisVisionShowcase"
        component={CanisVisionShowcase}
        durationInFrames={360} // 12 seconds @ 30fps
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
