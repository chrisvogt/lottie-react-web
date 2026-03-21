// IMPORTANT
// ---------
// This is an auto generated file with React CDK.
// Do not modify this file.
// Use `.scripts/user/pretest.js instead`.

process.env.NODE_ENV = 'development';
require('@babel/register');

// Add jsdom support for React component tests.
var JSDOM = require('jsdom').JSDOM;

var exposedProperties = ['window', 'navigator', 'document'];
var dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'http://localhost/',
});

global.window = dom.window;
global.document = dom.window.document;
Object.keys(document.defaultView).forEach((property) => {
  if (typeof global[property] === 'undefined') {
    exposedProperties.push(property);
    global[property] = document.defaultView[property];
  }
});

global.navigator = {
  userAgent: 'node.js'
};
global.IS_REACT_ACT_ENVIRONMENT = true;

global.window.requestAnimationFrame = function requestAnimationFrame(callback) {
  return setTimeout(callback, 0);
};
global.window.cancelAnimationFrame = function cancelAnimationFrame(id) {
  clearTimeout(id);
};

if (global.window.HTMLCanvasElement) {
  global.window.HTMLCanvasElement.prototype.getContext = function getContext() {
    return {
      fillStyle: '',
      fillRect: function fillRect() {},
    };
  };
}

process.on('unhandledRejection', function (error) {
  console.error('Unhandled Promise Rejection:');
  console.error(error && error.stack || error);
});

require('./user/pretest.js');
