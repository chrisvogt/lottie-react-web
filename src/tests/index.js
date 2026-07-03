const React = require('react');
const { render, cleanup } = require('@testing-library/react');
const { expect } = require('chai');
const sinon = require('sinon');
const proxyquire = require('proxyquire').noCallThru().noPreserveCache();

const pinjump = require('../stories/pinjump.json');
const beatingHeart = require('../stories/beating-heart.json');

const { describe, it, afterEach } = global;

const defaultOptions = {
  loop: true,
  autoplay: true,
  animationData: pinjump,
  rendererSettings: {
    preserveAspectRatio: 'xMidYMid slice',
  },
};

function createHarness() {
  const animation = {
    isPaused: false,
    animationData: null,
    addEventListener: sinon.stub(),
    destroy: sinon.stub(),
    pause: sinon.stub(),
    play: sinon.stub(),
    playSegments: sinon.stub(),
    removeEventListener: sinon.stub(),
    setDirection: sinon.stub(),
    setSpeed: sinon.stub(),
    stop: sinon.stub(),
  };

  const animationApi = {
    addValueCallback: sinon.stub(),
    getKeyPath: function getKeyPath(property) {
      return property;
    },
  };

  const lottie = {
    loadAnimation: sinon.spy(function loadAnimation(options) {
      animation.animationData = options.animationData;
      animation.loop = options.loop;
      return animation;
    }),
  };

  const lottieApi = {
    createAnimationApi: sinon.stub().returns(animationApi),
  };

  const LottieComponent = proxyquire('../index', {
    'lottie-api/dist/lottie_api': lottieApi,
    'lottie-web': lottie,
  }).default;

  return {
    LottieComponent,
    animation,
    animationApi,
    lottie,
    lottieApi,
  };
}

describe('react-lottie', () => {
  afterEach(() => {
    cleanup();
  });

  describe('props', () => {
    describe('ariaRole, ariaLabel, and title', () => {
      it('should set the aria role correctly', () => {
        const { LottieComponent } = createHarness();
        const { container } = render(
          React.createElement(LottieComponent, {
            options: defaultOptions,
            ariaRole: 'test',
            ariaLabel: 'testlabel',
            title: 'title',
          })
        );

        const element = container.querySelector('div');

        expect(element.getAttribute('role')).to.equal('test');
        expect(element.getAttribute('aria-label')).to.equal('testlabel');
        expect(element.getAttribute('title')).to.equal('title');
      });
    });

    describe('height and width', () => {
      it('should set the inline styles correctly', () => {
        const { LottieComponent } = createHarness();
        const { container } = render(
          React.createElement(LottieComponent, {
            options: defaultOptions,
            height: 199,
            width: 188,
          })
        );

        const element = container.querySelector('div');

        expect(element.style.height).to.equal('199px');
        expect(element.style.width).to.equal('188px');
      });
    });
  });

  describe('when props change', () => {
    it('should change the animation that is being played', () => {
      const ref = React.createRef();
      const { LottieComponent, lottie } = createHarness();
      const rendered = render(
        React.createElement(LottieComponent, {
          options: defaultOptions,
          ref,
        })
      );

      expect(ref.current.anim.animationData).to.equal(pinjump);

      rendered.rerender(
        React.createElement(LottieComponent, {
          options: {
            ...defaultOptions,
            animationData: beatingHeart,
          },
          ref,
        })
      );

      expect(lottie.loadAnimation.calledTwice).to.equal(true);
      expect(ref.current.anim.animationData).to.equal(beatingHeart);
    });
  });

  describe('component lifecycle', () => {
    describe('componentDidMount', () => {
      it('should register events', () => {
        const ref = React.createRef();
        const eventListener = {
          eventName: 'complete',
          callback: sinon.stub(),
        };
        const { LottieComponent } = createHarness();

        render(
          React.createElement(LottieComponent, {
            eventListeners: [eventListener],
            options: defaultOptions,
            ref,
          })
        );

        const registerEventsSpy = sinon.stub();
        ref.current.registerEvents = registerEventsSpy;
        ref.current.componentDidMount();

        expect(registerEventsSpy.callCount).to.equal(1);
      });

      it('should load the animation', () => {
        const ref = React.createRef();
        const { LottieComponent } = createHarness();

        render(
          React.createElement(LottieComponent, {
            options: defaultOptions,
            ref,
          })
        );

        expect(ref.current.anim.animationData).to.equal(pinjump);
      });
    });

    describe('componentWillUpdate', () => {
      it('should register events when animationData changes', () => {
        const ref = React.createRef();
        const { LottieComponent } = createHarness();

        render(
          React.createElement(LottieComponent, {
            options: defaultOptions,
            ref,
          })
        );

        const registerEventsSpy = sinon.stub();
        ref.current.registerEvents = registerEventsSpy;

        ref.current.componentWillUpdate({
          options: {
            ...defaultOptions,
            animationData: beatingHeart,
          },
          eventListeners: [],
        });

        expect(registerEventsSpy.callCount).to.equal(1);
      });
    });

    describe('componentDidUnmount', () => {
      it('should de-register events', () => {
        const ref = React.createRef();
        const { LottieComponent } = createHarness();
        const rendered = render(
          React.createElement(LottieComponent, {
            options: defaultOptions,
            ref,
          })
        );

        const deRegisterEventsSpy = sinon.stub();
        ref.current.deRegisterEvents = deRegisterEventsSpy;
        rendered.unmount();

        expect(deRegisterEventsSpy.callCount).to.equal(1);
      });

      it('should destroy the animation', () => {
        const ref = React.createRef();
        const { LottieComponent } = createHarness();
        const rendered = render(
          React.createElement(LottieComponent, {
            options: defaultOptions,
            ref,
          })
        );

        const destroySpy = sinon.stub();
        ref.current.anim = {
          destroy: destroySpy,
        };

        rendered.unmount();

        expect(destroySpy.callCount).to.equal(1);
      });
    });
  });
});
