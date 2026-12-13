/* GRAMMA – zbiorcze eksporty partii zadań (extra1.ts, extra2.ts …). Każda partia dopisuje wiersze do wybranych typów. */
import * as E1 from './extra1';
import * as E2 from './extra2';
import * as E3 from './extra3';
import * as E4 from './extra4';
import * as E5 from './extra5';
import * as E6 from './extra6';
import * as E7 from './extra7';
import * as E8 from './extra8';
import * as E9 from './extra9';
import * as E10 from './extra10';

const J = (...a: (string | undefined)[]) => a.filter(Boolean).join('\n');
export const XCHOICE = J(E1.X1_CHOICE, E2.X2_CHOICE, E3.X3_CHOICE, E6.X6_CHOICE, E7.X7_CHOICE, E8.X8_CHOICE, E10.X10_CHOICE);
export const XGAP = J(E4.X4_GAP, E7.X7_GAP, E9.X9_GAP);
export const XFIX = J(E4.X4_FIX, E7.X7_FIX, E9.X9_FIX);
export const XSORT = J(E5.X5_SORT, E10.X10_SORT);
export const XPAIRS = J(E5.X5_PAIRS, E10.X10_PAIRS);
export const XBUILD = J(E5.X5_BUILD, E10.X10_BUILD);
export const XCASE = J(E5.X5_CASE, E9.X9_CASE);
export const XPICK = J();
export const XMAP = J(E5.X5_MAP);
