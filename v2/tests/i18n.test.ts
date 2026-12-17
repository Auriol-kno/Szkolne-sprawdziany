import {expect,test} from 'bun:test';
import {messages} from '../src/messages';
test('every registered string has a Polish and an English value',()=>{
  for(const [key,en] of Object.entries(messages)){
    expect(key.trim()).toBeTruthy();expect(en.trim()).toBeTruthy();
    expect(en).not.toBe(key);
  }
});
