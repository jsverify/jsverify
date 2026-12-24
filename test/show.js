/* jshint node:true */
/* global describe, it */
"use strict";

var expect = require("chai").expect;
var jsc = require("../lib/jsverify.js");

function stringifyShowProperty(arb) {
  return jsc.forall(arb, function (x) {
    return !!arb.show(x).match(/^".*"$/);
  });
}

describe("primitive show", function () {
  describe("char", function () {
    it("show returns string wrapped in quotes", function () {
      jsc.assert(stringifyShowProperty(jsc.char));
    });
  });

  describe("asciichar", function () {
    it("show returns string wrapped in quotes", function () {
      jsc.assert(stringifyShowProperty(jsc.asciichar));
    });
  });

  describe("string", function () {
    it("show returns string wrapped in quotes", function () {
      jsc.assert(stringifyShowProperty(jsc.string));
    });
  });

  describe("nestring", function () {
    it("show returns string wrapped in quotes", function () {
      jsc.assert(stringifyShowProperty(jsc.nestring));
    });
  });

  describe("asciistring", function () {
    it("show returns string wrapped in quotes", function () {
      jsc.assert(stringifyShowProperty(jsc.asciistring));
    });
  });
});

describe("show.array", function () {
  it("renders empty arrays without calling the element renderer", function () {
    var fail = function () { throw new Error("no elements expected"); };
    expect(jsc.show.array(fail, [])).to.equal("[]");
  });

  it("uses the same element renderer in direct and curried calls", function () {
    var quote = jsc.show.def;
    var values = ["a, b", "c"];
    var expected = '["a, b", "c"]';
    expect(jsc.show.array(quote, values)).to.equal(expected);
    expect(jsc.show.array(quote)(values)).to.equal(expected);
  });
});
