
import React from 'react';
import { History, Briefcase, Store, Sparkles } from 'lucide-react';

export const TUTORIALS = [
  {
    id: '1',
    title: '雪花扎染技法详解',
    category: '扎染',
    duration: '14分钟',
    students: 836,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-KmiluyLHMTqbCAffssXP09oNYrqD7tH8zS_ZDMYARkIkdXP3LTc3J9rqd7gQUBby_dIEMs4PzGFCAQv1tsq6ZlenAuxhXYsPHFJL0j3EoIx--xtdJZ6fEyzYuHOvqZYnHqgy6bsHtctB4s8pWkgCM_qUKf5DPSOHTNZjP5XdRhqDuAoqjB3BptzjpH38Jh0M0fqBtooEjX3mcn9ldspGSn6XGCu74vmOdKWakH3xr8h_X0_gdoL3V0lnYBf4OR3nsnoSiIE2UFKf',
    price: 'free',
    level: '入门'
  },
  {
    id: '2',
    title: '传统夹染：几何纹样',
    category: '夹染',
    duration: '28分钟',
    students: 1204,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzBDpF7h61sUwfJ1k8UkKX8GucP0b44jSD1HKHXm8HWkIYuCu5ScuZ1IAgVJkNIon4cUnClHNRlI8Vbmbwo6H5GxkG0EPpArpo0QdLirE6rdzU5iOo8k7iNIDk6BVJ_TjoyOgc_jwT6LPF-nzbrUXfzVZViCSZlk3dyG_k6oPjOyckTLOkAyV2xQQ-pbh27xJbez_1NmdBVv9hBSzxoLDny2YlfD0zYHa0rSkPvUFeGrf-UV8HTCayqCh50mRU6ez8Yt-DEPgEYf8m',
    price: 19.9,
    level: '进阶'
  }
];

export const PRODUCTS = [
  {
    id: 'p1',
    name: '云纹龙腾 · 手工蓝染全棉T恤',
    price: 128,
    sales: '123人购',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClW8rCDqi5g6lw-kjDhTpIVFGJtE9NSrpvA410qZhmIXhbdY5pqB9iItusWBoSbW6xCrnDYuNs9nXRgBjtPYt6ddI9r2tPiR-FUA826LVHLK-aN5AIO3590_GIvnUEcaUap2_-_139QxdWHvqkzSHKwTYFcU6PQIouBx0I3ll9E-lyaP4YeLbMLzqYmkPJkDmPUlnZonoDLvrmsWizM5IUY9sqdsJUMMQBidkdUiOPj23J3-CMA4a1N7DyHJyaf0V2mqNQl9fo_ZMC',
    tag: '热销榜 NO.1'
  },
  {
    id: 'p2',
    name: '年年有余 · 纯棉帆布手工托特包',
    price: 86,
    sales: '892人购',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUHT702DSTSKNhfyMb7jSHnsc1iFe0yshePrJslmmjGwkd1Ug_SETWieFBrUq5HDKpzzQpd8AGGcNsQUwqmf4H9JirLagnx5YblFCcuE7YiwGoiVDH7Hbn2bt4Bz6FnJSt2yCDYv3jRRn9Ub8lM-wwxBH6gon0e4jWJioe4qwY50RhSHDbAsbVQT8z8iDUfKDP7jwo95KfUPaHqhuSHpN991nLuVPQT85T6GsfQ9tEa5sL3KFzVtQiPNIUAHL7OShwybmEqKzvC4Pt'
  },
  {
    id: 'p3',
    name: '法阵纹样 · 家居棉麻抱枕套',
    price: 59,
    sales: '45人购',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-prh5xT52vC23u2PSAa0bJ7BWVAQImyE6UvzTZoy87tN51YwMBsG8j8PQhWjmj-eGiIgh70O6oC7FQduanOoc5G0mpBdpkQGIxXJ5JAwVhZUNhjkJ-tmG_DqsfleLL_woG5w6q6PEgM5QGkXgxwcbGfcLFBOH2eDs-qMl1tyjdWoWToMa8jSW_xCIaPnTeQbdyNITgxEDGTyS2I0qx8MexzBiUDt5o9CwqpmdO73pKsGBZKRttm2NJ8XsuunxdSJKH9No4o9qh_eY',
    tag: '新品'
  },
  {
    id: 'p4',
    name: '繁花似锦 · 随身棉布收纳袋',
    price: 35,
    sales: '1.2k购',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBksfmjVulnQ9xblEyuzJJAo0qA1c_WWidXKIg8y-rwqckCHMw3CkmFAip_Xgl7RaDFNWwLaE-uMavJVgKchYM8AAjWZKgWbsmNkqmwN12cVpgxJmBIowpwC4kqtQBcAKNUnWfzEoi_b4ITYwsK3szUTZJd7KnZFmCbUDk3I503VhzjauSfpNflSU9cVb_6ZscOh2oN8gncAAPVBav7bUlXReNydCU1SBy7D3sl8_wvPetVvONj_QKrE5MWW-jYrIGq0flmGnWxYc3y'
  }
];

export const CATEGORIES = [
  { name: '传统工艺', icon: <History className="w-6 h-6" />, color: 'bg-indigo-50 text-indigo-900' },
  { name: '材料工具', icon: <Briefcase className="w-6 h-6" />, color: 'bg-indigo-50 text-indigo-900' },
  { name: '定制工坊', icon: <Store className="w-6 h-6" />, color: 'bg-indigo-50 text-indigo-900' },
  { name: 'AI创作', icon: <Sparkles className="w-6 h-6" />, color: 'indigo-gradient text-white' },
];
