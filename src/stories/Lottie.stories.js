import React from 'react';
import Lottie from '../index';
import LottieControl from './lottie-control';
import LottieControlSegments from './lottie-control-segments';
import ToggleLike from './toggle-like';
import TransitionLoop from './TransitionLoop';
import TransitionWithOptions from './TransitionWithOptions';
import animationData from './pinjump.json';

const meta = {
  title: 'Examples/Lottie Animation View',
  component: Lottie,
};

export default meta;

export const WithControl = {
  name: 'with control',
  render: () => <LottieControl />,
};

export const ToggleLikeExample = {
  name: 'toggle like',
  render: () => <ToggleLike />,
};

export const TransitionsAndLoops = {
  name: 'transitions & loops',
  render: () => <TransitionLoop />,
};

export const TransitionsWithOptions = {
  name: 'transitions with options',
  render: () => <TransitionWithOptions />,
};

export const WithSegments = {
  name: 'with segments',
  render: () => <LottieControlSegments />,
};

export const BasicPlayer = {
  name: 'basic player',
  args: {
    options: {
      animationData,
    },
  },
  render: (args) => <Lottie {...args} />,
};
