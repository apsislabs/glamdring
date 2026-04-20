import aDict from "../lib/dict/a.json";
import bDict from "../lib/dict/b.json";
import cDict from "../lib/dict/c.json";
import dDict from "../lib/dict/d.json";
import eDict from "../lib/dict/e.json";
import fDict from "../lib/dict/f.json";
import gDict from "../lib/dict/g.json";
import hDict from "../lib/dict/h.json";
import iDict from "../lib/dict/i.json";
import jDict from "../lib/dict/j.json";
import kDict from "../lib/dict/k.json";
import lDict from "../lib/dict/l.json";
import mDict from "../lib/dict/m.json";
import nDict from "../lib/dict/n.json";
import oDict from "../lib/dict/o.json";
import pDict from "../lib/dict/p.json";
import qDict from "../lib/dict/q.json";
import rDict from "../lib/dict/r.json";
import sDict from "../lib/dict/s.json";
import tDict from "../lib/dict/t.json";
import uDict from "../lib/dict/u.json";
import vDict from "../lib/dict/v.json";
import wDict from "../lib/dict/w.json";
import xDict from "../lib/dict/x.json";
import yDict from "../lib/dict/y.json";
import zDict from "../lib/dict/z.json";

type DictBucket = Record<string, string>;

const DICT_MODULES: Record<string, DictBucket> = {
  a: aDict,
  b: bDict,
  c: cDict,
  d: dDict,
  e: eDict,
  f: fDict,
  g: gDict,
  h: hDict,
  i: iDict,
  j: jDict,
  k: kDict,
  l: lDict,
  m: mDict,
  n: nDict,
  o: oDict,
  p: pDict,
  q: qDict,
  r: rDict,
  s: sDict,
  t: tDict,
  u: uDict,
  v: vDict,
  w: wDict,
  x: xDict,
  y: yDict,
  z: zDict,
};

function getBucket(word: string): DictBucket | undefined {
  const first = word[0]?.toLowerCase();
  if (!first) return undefined;
  return DICT_MODULES[first];
}

export function lookupDictionary(word: string): string | undefined {
  const bucket = getBucket(word);
  if (!bucket) return undefined;

  return bucket[word] ?? bucket[word.toLowerCase()];
}
