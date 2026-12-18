!function n(t,i,o){function f(r,e){if(!i[r]){if(!t[r]){var a="function"==typeof require&&require
if(!e&&a)return a(r,!0)
if(s)return s(r,!0)
throw(a=new Error("Cannot find module '"+r+"'")).code="MODULE_NOT_FOUND",a}a=i[r]={exports:{}},t[r][0].call(a.exports,function(e){return f(t[r][1][e]||e)},a,a.exports,n,t,i,o)}return i[r].exports}for(var s="function"==typeof require&&require,e=0;e<o.length;e++)f(o[e])
return f}({1:[function(e,r,a){"use strict"
r.exports=function(){var e=new Float32Array(9)
return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,e}},{}],2:[function(e,r,a){"use strict"
r.exports=function(){var e=new Float32Array(16)
return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}},{}],3:[function(e,r,a){"use strict"
Object.defineProperty(a,"__esModule",{value:!0}),a.makeNoise2D=void 0
var f=e("./shuffle_seed"),m=(Math.sqrt(3)-1)/2,T=(1/Math.sqrt(3)-1)/2
function d(e,r,a){return{dx:-r-e*m,dy:-a-e*m,xsb:r,ysb:a}}a.makeNoise2D=function(e){for(var r=[],a=0;a<_.length;a+=4){for(var t=u[_[a]],i=null,n=null,o=0;o<t.length;o+=3)n=d(t[o],t[o+1],t[o+2]),null===i?r[a/4]=n:i.next=n,i=n
n.next=d(_[a+1],_[a+2],_[a+3])}for(var p=[],a=0;a<c.length;a+=2)p[c[a]]=r[c[a+1]]
for(var E=new Uint8Array(256),g=new Uint8Array(256),s=new Uint8Array(256),a=0;a<256;a++)s[a]=a
for((v=new Uint32Array(1))[0]=e,v=f.default(f.default(f.default(v))),a=255;0<=a;a--){var v=f.default(v),l=new Uint32Array(1)
l[0]=(v[0]+31)%(a+1),l[0]<0&&(l[0]+=a+1),E[a]=s[l[0]],g[a]=14&E[a],s[l[0]]=s[a]}return function(e,r){for(var a=(e+r)*T,t=e+a,i=r+a,n=Math.floor(t),o=Math.floor(i),s=e-(n+(a=(n+o)*m)),v=r-(o+a),l=0,f=p[(a=t-n)-(t=i-o)+1|(i=a+t)<<1|i+t<<2|i+a<<4];void 0!==f;f=f.next){var u,c,_=s+f.dx,d=v+f.dy,h=2-_*_-d*d
0<h&&(u=n+f.xsb,c=o+f.ysb,u=E[255&u],c=g[u+c&255],l+=h*h*h*h*(A[c]*_+A[c+1]*d))}return l*(1/47)}}
var u=[[1,1,0,1,0,1,0,0,0],[1,1,0,1,0,1,2,1,1]],A=[5,2,2,5,-5,2,-2,5,5,-2,2,-5,-5,-2,-2,-5],c=[0,1,1,0,4,1,17,0,20,2,21,2,22,5,23,5,26,4,39,3,42,4,43,3],_=[0,0,1,-1,0,0,-1,1,0,2,1,1,1,2,2,0,1,2,0,2,1,0,0,0]},{"./shuffle_seed":7}],4:[function(e,r,a){"use strict"
Object.defineProperty(a,"__esModule",{value:!0}),a.makeNoise3D=void 0
var f=e("./shuffle_seed"),O=(Math.sqrt(4)-1)/3,D=(1/Math.sqrt(4)-1)/3
function d(e,r,a,t){return{dx:-r-e*O,dy:-a-e*O,dz:-t-e*O,xsb:r,ysb:a,zsb:t}}a.makeNoise3D=function(e){for(var r=[],a=0;a<_.length;a+=9){for(var t=u[_[a]],i=null,n=null,o=0;o<t.length;o+=4)n=d(t[o],t[o+1],t[o+2],t[o+3]),null===i?r[a/9]=n:i.next=n,i=n
n.next=d(_[a+1],_[a+2],_[a+3],_[a+4]),n.next.next=d(_[a+5],_[a+6],_[a+7],_[a+8])}for(var S=[],a=0;a<c.length;a+=2)S[c[a]]=r[c[a+1]]
for(var I=new Uint8Array(256),R=new Uint8Array(256),s=new Uint8Array(256),a=0;a<256;a++)s[a]=a
for((v=new Uint32Array(1))[0]=e,v=f.default(f.default(f.default(v))),a=255;0<=a;a--){var v=f.default(v),l=new Uint32Array(1)
l[0]=(v[0]+31)%(a+1),l[0]<0&&(l[0]+=a+1),I[a]=s[l[0]],R[a]=I[a]%24*3,s[l[0]]=s[a]}return function(e,r,a){for(var t=e+(c=(e+r+a)*D),i=r+c,n=a+c,o=Math.floor(t),s=Math.floor(i),v=Math.floor(n),l=e-(o+(c=(o+s+v)*O)),f=r-(s+c),u=a-(v+c),c=t-o,_=0,d=S[(t=i-s)-(i=n-v)+1|c-t+1<<1|c-i+1<<2|(n=c+t+i)<<3|n+i<<5|n+t<<7|n+c<<9];void 0!==d;d=d.next){var h,p,E,g=l+d.dx,m=f+d.dy,T=u+d.dz,A=2-g*g-m*m-T*T
0<A&&(h=o+d.xsb,p=s+d.ysb,E=v+d.zsb,h=I[255&h],p=I[h+p&255],E=R[p+E&255],_+=A*A*A*A*(L[E]*g+L[E+1]*m+L[E+2]*T))}return _*(1/103)}}
var u=[[0,0,0,0,1,1,0,0,1,0,1,0,1,0,0,1],[2,1,1,0,2,1,0,1,2,0,1,1,3,1,1,1],[1,1,0,0,1,0,1,0,1,0,0,1,2,1,1,0,2,1,0,1,2,0,1,1]],L=[-11,4,4,-4,11,4,-4,4,11,11,4,4,4,11,4,4,4,11,-11,-4,4,-4,-11,4,-4,-4,11,11,-4,4,4,-11,4,4,-4,11,-11,4,-4,-4,11,-4,-4,4,-11,11,4,-4,4,11,-4,4,4,-11,-11,-4,-4,-4,-11,-4,-4,-4,-11,11,-4,-4,4,-11,-4,4,-4,-11],c=[0,2,1,1,2,2,5,1,6,0,7,0,32,2,34,2,129,1,133,1,160,5,161,5,518,0,519,0,546,4,550,4,645,3,647,3,672,5,673,5,674,4,677,3,678,4,679,3,680,13,681,13,682,12,685,14,686,12,687,14,712,20,714,18,809,21,813,23,840,20,841,21,1198,19,1199,22,1226,18,1230,19,1325,23,1327,22,1352,15,1353,17,1354,15,1357,17,1358,16,1359,16,1360,11,1361,10,1362,11,1365,10,1366,9,1367,9,1392,11,1394,11,1489,10,1493,10,1520,8,1521,8,1878,9,1879,9,1906,7,1910,7,2005,6,2007,6,2032,8,2033,8,2034,7,2037,6,2038,7,2039,6],_=[0,0,1,-1,0,0,1,0,-1,0,0,-1,1,0,0,0,1,-1,0,0,-1,0,1,0,0,-1,1,0,2,1,1,0,1,1,1,-1,0,2,1,0,1,1,1,-1,1,0,2,0,1,1,1,-1,1,1,1,3,2,1,0,3,1,2,0,1,3,2,0,1,3,1,0,2,1,3,0,2,1,3,0,1,2,1,1,1,0,0,2,2,0,0,1,1,0,1,0,2,0,2,0,1,1,0,0,1,2,0,0,2,2,0,0,0,0,1,1,-1,1,2,0,0,0,0,1,-1,1,1,2,0,0,0,0,1,1,1,-1,2,3,1,1,1,2,0,0,2,2,3,1,1,1,2,2,0,0,2,3,1,1,1,2,0,2,0,2,1,1,-1,1,2,0,0,2,2,1,1,-1,1,2,2,0,0,2,1,-1,1,1,2,0,0,2,2,1,-1,1,1,2,0,2,0,2,1,1,1,-1,2,2,0,0,2,1,1,1,-1,2,0,2,0]},{"./shuffle_seed":7}],5:[function(e,r,a){"use strict"
Object.defineProperty(a,"__esModule",{value:!0}),a.makeNoise4D=void 0
var f=e("./shuffle_seed"),M=(Math.sqrt(5)-1)/4,b=(1/Math.sqrt(5)-1)/4
function d(e,r,a,t,i){return{dx:-r-e*M,dy:-a-e*M,dz:-t-e*M,dw:-i-e*M,xsb:r,ysb:a,zsb:t,wsb:i}}a.makeNoise4D=function(e){for(var r=[],a=0;a<_.length;a+=16){for(var t=u[_[a]],i=null,n=null,o=0;o<t.length;o+=5)n=d(t[o],t[o+1],t[o+2],t[o+3],t[o+4]),null===i?r[a/16]=n:i.next=n,i=n
n.next=d(_[a+1],_[a+2],_[a+3],_[a+4],_[a+5]),n.next.next=d(_[a+6],_[a+7],_[a+8],_[a+9],_[a+10]),n.next.next.next=d(_[a+11],_[a+12],_[a+13],_[a+14],_[a+15])}for(var y=[],a=0;a<c.length;a+=2)y[c[a]]=r[c[a+1]]
for(var w=new Uint8Array(256),N=new Uint8Array(256),s=new Uint8Array(256),a=0;a<256;a++)s[a]=a
for((v=new Uint32Array(1))[0]=e,v=f.default(f.default(f.default(v))),a=255;0<=a;a--){var v=f.default(v),l=new Uint32Array(1)
l[0]=(v[0]+31)%(a+1),l[0]<0&&(l[0]+=a+1),w[a]=s[l[0]],N[a]=252&w[a],s[l[0]]=s[a]}return function(e,r,a,t){for(var i=e+(p=(e+r+a+t)*b),n=r+p,o=a+p,s=t+p,v=Math.floor(i),l=Math.floor(n),f=Math.floor(o),u=Math.floor(s),c=e-(v+(p=(v+l+f+u)*M)),_=r-(l+p),d=a-(f+p),h=t-(u+p),p=i-v,i=n-l,E=0,g=y[(n=o-f)-(o=s-u)+1|i-n+1<<1|i-o+1<<2|p-i+1<<3|p-n+1<<4|p-o+1<<5|(s=p+i+n+o)<<6|s+o<<8|s+n<<11|s+i<<14|s+p<<17];void 0!==g;g=g.next){var m,T,A,S,I=c+g.dx,R=_+g.dy,O=d+g.dz,D=h+g.dw,L=2-I*I-R*R-O*O-D*D
0<L&&(m=v+g.xsb,T=l+g.ysb,A=f+g.zsb,S=u+g.wsb,m=w[255&m],T=w[m+T&255],A=w[T+A&255],S=N[A+S&255],E+=L*L*L*L*(P[S]*I+P[S+1]*R+P[S+2]*O+P[S+3]*D))}return E*(1/30)}}
var u=[[0,0,0,0,0,1,1,0,0,0,1,0,1,0,0,1,0,0,1,0,1,0,0,0,1],[3,1,1,1,0,3,1,1,0,1,3,1,0,1,1,3,0,1,1,1,4,1,1,1,1],[1,1,0,0,0,1,0,1,0,0,1,0,0,1,0,1,0,0,0,1,2,1,1,0,0,2,1,0,1,0,2,1,0,0,1,2,0,1,1,0,2,0,1,0,1,2,0,0,1,1],[3,1,1,1,0,3,1,1,0,1,3,1,0,1,1,3,0,1,1,1,2,1,1,0,0,2,1,0,1,0,2,1,0,0,1,2,0,1,1,0,2,0,1,0,1,2,0,0,1,1]],P=[3,1,1,1,1,3,1,1,1,1,3,1,1,1,1,3,-3,1,1,1,-1,3,1,1,-1,1,3,1,-1,1,1,3,3,-1,1,1,1,-3,1,1,1,-1,3,1,1,-1,1,3,-3,-1,1,1,-1,-3,1,1,-1,-1,3,1,-1,-1,1,3,3,1,-1,1,1,3,-1,1,1,1,-3,1,1,1,-1,3,-3,1,-1,1,-1,3,-1,1,-1,1,-3,1,-1,1,-1,3,3,-1,-1,1,1,-3,-1,1,1,-1,-3,1,1,-1,-1,3,-3,-1,-1,1,-1,-3,-1,1,-1,-1,-3,1,-1,-1,-1,3,3,1,1,-1,1,3,1,-1,1,1,3,-1,1,1,1,-3,-3,1,1,-1,-1,3,1,-1,-1,1,3,-1,-1,1,1,-3,3,-1,1,-1,1,-3,1,-1,1,-1,3,-1,1,-1,1,-3,-3,-1,1,-1,-1,-3,1,-1,-1,-1,3,-1,-1,-1,1,-3,3,1,-1,-1,1,3,-1,-1,1,1,-3,-1,1,1,-1,-3,-3,1,-1,-1,-1,3,-1,-1,-1,1,-3,-1,-1,1,-1,-3,3,-1,-1,-1,1,-3,-1,-1,1,-1,-3,-1,1,-1,-1,-3,-3,-1,-1,-1,-1,-3,-1,-1,-1,-1,-3,-1,-1,-1,-1,-3],c=[0,3,1,2,2,3,5,2,6,1,7,1,8,3,9,2,10,3,13,2,16,3,18,3,22,1,23,1,24,3,26,3,33,2,37,2,38,1,39,1,41,2,45,2,54,1,55,1,56,0,57,0,58,0,59,0,60,0,61,0,62,0,63,0,256,3,258,3,264,3,266,3,272,3,274,3,280,3,282,3,2049,2,2053,2,2057,2,2061,2,2081,2,2085,2,2089,2,2093,2,2304,9,2305,9,2312,9,2313,9,16390,1,16391,1,16406,1,16407,1,16422,1,16423,1,16438,1,16439,1,16642,8,16646,8,16658,8,16662,8,18437,6,18439,6,18469,6,18471,6,18688,9,18689,9,18690,8,18693,6,18694,8,18695,6,18696,9,18697,9,18706,8,18710,8,18725,6,18727,6,131128,0,131129,0,131130,0,131131,0,131132,0,131133,0,131134,0,131135,0,131352,7,131354,7,131384,7,131386,7,133161,5,133165,5,133177,5,133181,5,133376,9,133377,9,133384,9,133385,9,133400,7,133402,7,133417,5,133421,5,133432,7,133433,5,133434,7,133437,5,147510,4,147511,4,147518,4,147519,4,147714,8,147718,8,147730,8,147734,8,147736,7,147738,7,147766,4,147767,4,147768,7,147770,7,147774,4,147775,4,149509,6,149511,6,149541,6,149543,6,149545,5,149549,5,149558,4,149559,4,149561,5,149565,5,149566,4,149567,4,149760,9,149761,9,149762,8,149765,6,149766,8,149767,6,149768,9,149769,9,149778,8,149782,8,149784,7,149786,7,149797,6,149799,6,149801,5,149805,5,149814,4,149815,4,149816,7,149817,5,149818,7,149821,5,149822,4,149823,4,149824,37,149825,37,149826,36,149829,34,149830,36,149831,34,149832,37,149833,37,149842,36,149846,36,149848,35,149850,35,149861,34,149863,34,149865,33,149869,33,149878,32,149879,32,149880,35,149881,33,149882,35,149885,33,149886,32,149887,32,150080,49,150082,48,150088,49,150098,48,150104,47,150106,47,151873,46,151877,45,151881,46,151909,45,151913,44,151917,44,152128,49,152129,46,152136,49,152137,46,166214,43,166215,42,166230,43,166247,42,166262,41,166263,41,166466,48,166470,43,166482,48,166486,43,168261,45,168263,42,168293,45,168295,42,168512,31,168513,28,168514,31,168517,28,168518,25,168519,25,280952,40,280953,39,280954,40,280957,39,280958,38,280959,38,281176,47,281178,47,281208,40,281210,40,282985,44,282989,44,283001,39,283005,39,283208,30,283209,27,283224,30,283241,27,283256,22,283257,22,297334,41,297335,41,297342,38,297343,38,297554,29,297558,24,297562,29,297590,24,297594,21,297598,21,299365,26,299367,23,299373,26,299383,23,299389,20,299391,20,299584,31,299585,28,299586,31,299589,28,299590,25,299591,25,299592,30,299593,27,299602,29,299606,24,299608,30,299610,29,299621,26,299623,23,299625,27,299629,26,299638,24,299639,23,299640,22,299641,22,299642,21,299645,20,299646,21,299647,20,299648,61,299649,60,299650,61,299653,60,299654,59,299655,59,299656,58,299657,57,299666,55,299670,54,299672,58,299674,55,299685,52,299687,51,299689,57,299693,52,299702,54,299703,51,299704,56,299705,56,299706,53,299709,50,299710,53,299711,50,299904,61,299906,61,299912,58,299922,55,299928,58,299930,55,301697,60,301701,60,301705,57,301733,52,301737,57,301741,52,301952,79,301953,79,301960,76,301961,76,316038,59,316039,59,316054,54,316071,51,316086,54,316087,51,316290,78,316294,78,316306,73,316310,73,318085,77,318087,77,318117,70,318119,70,318336,79,318337,79,318338,78,318341,77,318342,78,318343,77,430776,56,430777,56,430778,53,430781,50,430782,53,430783,50,431e3,75,431002,72,431032,75,431034,72,432809,74,432813,69,432825,74,432829,69,433032,76,433033,76,433048,75,433065,74,433080,75,433081,74,447158,71,447159,68,447166,71,447167,68,447378,73,447382,73,447386,72,447414,71,447418,72,447422,71,449189,70,449191,70,449197,69,449207,68,449213,69,449215,68,449408,67,449409,67,449410,66,449413,64,449414,66,449415,64,449416,67,449417,67,449426,66,449430,66,449432,65,449434,65,449445,64,449447,64,449449,63,449453,63,449462,62,449463,62,449464,65,449465,63,449466,65,449469,63,449470,62,449471,62,449472,19,449473,19,449474,18,449477,16,449478,18,449479,16,449480,19,449481,19,449490,18,449494,18,449496,17,449498,17,449509,16,449511,16,449513,15,449517,15,449526,14,449527,14,449528,17,449529,15,449530,17,449533,15,449534,14,449535,14,449728,19,449729,19,449730,18,449734,18,449736,19,449737,19,449746,18,449750,18,449752,17,449754,17,449784,17,449786,17,451520,19,451521,19,451525,16,451527,16,451528,19,451529,19,451557,16,451559,16,451561,15,451565,15,451577,15,451581,15,451776,19,451777,19,451784,19,451785,19,465858,18,465861,16,465862,18,465863,16,465874,18,465878,18,465893,16,465895,16,465910,14,465911,14,465918,14,465919,14,466114,18,466118,18,466130,18,466134,18,467909,16,467911,16,467941,16,467943,16,468160,13,468161,13,468162,13,468163,13,468164,13,468165,13,468166,13,468167,13,580568,17,580570,17,580585,15,580589,15,580598,14,580599,14,580600,17,580601,15,580602,17,580605,15,580606,14,580607,14,580824,17,580826,17,580856,17,580858,17,582633,15,582637,15,582649,15,582653,15,582856,12,582857,12,582872,12,582873,12,582888,12,582889,12,582904,12,582905,12,596982,14,596983,14,596990,14,596991,14,597202,11,597206,11,597210,11,597214,11,597234,11,597238,11,597242,11,597246,11,599013,10,599015,10,599021,10,599023,10,599029,10,599031,10,599037,10,599039,10,599232,13,599233,13,599234,13,599235,13,599236,13,599237,13,599238,13,599239,13,599240,12,599241,12,599250,11,599254,11,599256,12,599257,12,599258,11,599262,11,599269,10,599271,10,599272,12,599273,12,599277,10,599279,10,599282,11,599285,10,599286,11,599287,10,599288,12,599289,12,599290,11,599293,10,599294,11,599295,10],_=[0,0,1,-1,0,0,0,1,0,-1,0,0,1,0,0,-1,0,0,-1,1,0,0,0,0,1,-1,0,0,0,1,0,-1,0,0,-1,0,1,0,0,0,-1,1,0,0,0,0,1,-1,0,0,-1,0,0,1,0,0,-1,0,1,0,0,0,-1,1,0,2,1,1,0,0,1,1,1,-1,0,1,1,1,0,-1,0,2,1,0,1,0,1,1,-1,1,0,1,1,0,1,-1,0,2,0,1,1,0,1,-1,1,1,0,1,0,1,1,-1,0,2,1,0,0,1,1,1,-1,0,1,1,1,0,-1,1,0,2,0,1,0,1,1,-1,1,0,1,1,0,1,-1,1,0,2,0,0,1,1,1,-1,0,1,1,1,0,-1,1,1,1,4,2,1,1,0,4,1,2,1,0,4,1,1,2,0,1,4,2,1,0,1,4,1,2,0,1,4,1,1,0,2,1,4,2,0,1,1,4,1,0,2,1,4,1,0,1,2,1,4,0,2,1,1,4,0,1,2,1,4,0,1,1,2,1,2,1,1,0,0,3,2,1,0,0,3,1,2,0,0,1,2,1,0,1,0,3,2,0,1,0,3,1,0,2,0,1,2,0,1,1,0,3,0,2,1,0,3,0,1,2,0,1,2,1,0,0,1,3,2,0,0,1,3,1,0,0,2,1,2,0,1,0,1,3,0,2,0,1,3,0,1,0,2,1,2,0,0,1,1,3,0,0,2,1,3,0,0,1,2,2,3,1,1,1,0,2,1,1,1,-1,2,2,0,0,0,2,3,1,1,0,1,2,1,1,-1,1,2,2,0,0,0,2,3,1,0,1,1,2,1,-1,1,1,2,2,0,0,0,2,3,1,1,1,0,2,1,1,1,-1,2,0,2,0,0,2,3,1,1,0,1,2,1,1,-1,1,2,0,2,0,0,2,3,0,1,1,1,2,-1,1,1,1,2,0,2,0,0,2,3,1,1,1,0,2,1,1,1,-1,2,0,0,2,0,2,3,1,0,1,1,2,1,-1,1,1,2,0,0,2,0,2,3,0,1,1,1,2,-1,1,1,1,2,0,0,2,0,2,3,1,1,0,1,2,1,1,-1,1,2,0,0,0,2,2,3,1,0,1,1,2,1,-1,1,1,2,0,0,0,2,2,3,0,1,1,1,2,-1,1,1,1,2,0,0,0,2,2,1,1,1,-1,0,1,1,1,0,-1,0,0,0,0,0,2,1,1,-1,1,0,1,1,0,1,-1,0,0,0,0,0,2,1,-1,1,1,0,1,0,1,1,-1,0,0,0,0,0,2,1,1,-1,0,1,1,1,0,-1,1,0,0,0,0,0,2,1,-1,1,0,1,1,0,1,-1,1,0,0,0,0,0,2,1,-1,0,1,1,1,0,-1,1,1,0,0,0,0,0,2,1,1,1,-1,0,1,1,1,0,-1,2,2,0,0,0,2,1,1,-1,1,0,1,1,0,1,-1,2,2,0,0,0,2,1,1,-1,0,1,1,1,0,-1,1,2,2,0,0,0,2,1,1,1,-1,0,1,1,1,0,-1,2,0,2,0,0,2,1,-1,1,1,0,1,0,1,1,-1,2,0,2,0,0,2,1,-1,1,0,1,1,0,1,-1,1,2,0,2,0,0,2,1,1,-1,1,0,1,1,0,1,-1,2,0,0,2,0,2,1,-1,1,1,0,1,0,1,1,-1,2,0,0,2,0,2,1,-1,0,1,1,1,0,-1,1,1,2,0,0,2,0,2,1,1,-1,0,1,1,1,0,-1,1,2,0,0,0,2,2,1,-1,1,0,1,1,0,1,-1,1,2,0,0,0,2,2,1,-1,0,1,1,1,0,-1,1,1,2,0,0,0,2,3,1,1,0,0,0,2,2,0,0,0,2,1,1,1,-1,3,1,0,1,0,0,2,0,2,0,0,2,1,1,1,-1,3,1,0,0,1,0,2,0,0,2,0,2,1,1,1,-1,3,1,1,0,0,0,2,2,0,0,0,2,1,1,-1,1,3,1,0,1,0,0,2,0,2,0,0,2,1,1,-1,1,3,1,0,0,0,1,2,0,0,0,2,2,1,1,-1,1,3,1,1,0,0,0,2,2,0,0,0,2,1,-1,1,1,3,1,0,0,1,0,2,0,0,2,0,2,1,-1,1,1,3,1,0,0,0,1,2,0,0,0,2,2,1,-1,1,1,3,1,0,1,0,0,2,0,2,0,0,2,-1,1,1,1,3,1,0,0,1,0,2,0,0,2,0,2,-1,1,1,1,3,1,0,0,0,1,2,0,0,0,2,2,-1,1,1,1,3,3,2,1,0,0,3,1,2,0,0,4,1,1,1,1,3,3,2,0,1,0,3,1,0,2,0,4,1,1,1,1,3,3,0,2,1,0,3,0,1,2,0,4,1,1,1,1,3,3,2,0,0,1,3,1,0,0,2,4,1,1,1,1,3,3,0,2,0,1,3,0,1,0,2,4,1,1,1,1,3,3,0,0,2,1,3,0,0,1,2,4,1,1,1,1,3,3,2,1,0,0,3,1,2,0,0,2,1,1,1,-1,3,3,2,0,1,0,3,1,0,2,0,2,1,1,1,-1,3,3,0,2,1,0,3,0,1,2,0,2,1,1,1,-1,3,3,2,1,0,0,3,1,2,0,0,2,1,1,-1,1,3,3,2,0,0,1,3,1,0,0,2,2,1,1,-1,1,3,3,0,2,0,1,3,0,1,0,2,2,1,1,-1,1,3,3,2,0,1,0,3,1,0,2,0,2,1,-1,1,1,3,3,2,0,0,1,3,1,0,0,2,2,1,-1,1,1,3,3,0,0,2,1,3,0,0,1,2,2,1,-1,1,1,3,3,0,2,1,0,3,0,1,2,0,2,-1,1,1,1,3,3,0,2,0,1,3,0,1,0,2,2,-1,1,1,1,3,3,0,0,2,1,3,0,0,1,2,2,-1,1,1,1]},{"./shuffle_seed":7}],6:[function(e,r,a){"use strict"
Object.defineProperty(a,"__esModule",{value:!0}),a.makeNoise4D=a.makeNoise3D=a.makeNoise2D=void 0
var t=e("./2d")
Object.defineProperty(a,"makeNoise2D",{enumerable:!0,get:function(){return t.makeNoise2D}})
var i=e("./3d")
Object.defineProperty(a,"makeNoise3D",{enumerable:!0,get:function(){return i.makeNoise3D}})
var n=e("./4d")
Object.defineProperty(a,"makeNoise4D",{enumerable:!0,get:function(){return n.makeNoise4D}})},{"./2d":3,"./3d":4,"./4d":5}],7:[function(e,r,a){"use strict"
Object.defineProperty(a,"__esModule",{value:!0}),a.default=function(e){var r=new Uint32Array(1)
return r[0]=1664525*e[0]+1013904223,r}},{}],8:[function(e,r,a){"use strict"
function n(e){e="function"==typeof e?e:e?function(){var r=0,a=0,t=0,i=1,e=function(){var t=4022871197
return function(e){e=e.toString()
for(var r=0;r<e.length;r++){var a=.02519603282416938*(t+=e.charCodeAt(r))
a-=t=a>>>0,t=(a*=t)>>>0,t+=4294967296*(a-=t)}return 2.3283064365386963e-10*(t>>>0)}}()
r=e(" "),a=e(" "),t=e(" ")
for(var n=0;n<arguments.length;n++)(r-=e(arguments[n]))<0&&(r+=1),(a-=e(arguments[n]))<0&&(a+=1),(t-=e(arguments[n]))<0&&(t+=1)
return function(){var e=2091639*r+2.3283064365386963e-10*i
return r=a,a=t,t=e-(i=0|e)}}(e):Math.random
this.p=o(e),this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512)
for(var r=0;r<512;r++)this.perm[r]=this.p[255&r],this.permMod12[r]=this.perm[r]%12}function o(e){for(var r=new Uint8Array(256),a=0;a<256;a++)r[a]=a
for(a=0;a<255;a++){var t=a+~~(e()*(256-a)),i=r[a]
r[a]=r[t],r[t]=i}return r}var m,T,y,V,q
m=.5*(Math.sqrt(3)-1),T=(3-Math.sqrt(3))/6,y=1/6,V=(Math.sqrt(5)-1)/4,q=(5-Math.sqrt(5))/20,n.prototype={grad3:new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),grad4:new Float32Array([0,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,1,0,1,1,1,0,1,-1,1,0,-1,1,1,0,-1,-1,-1,0,1,1,-1,0,1,-1,-1,0,-1,1,-1,0,-1,-1,1,1,0,1,1,1,0,-1,1,-1,0,1,1,-1,0,-1,-1,1,0,1,-1,1,0,-1,-1,-1,0,1,-1,-1,0,-1,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,0]),noise2D:function(e,r){var a,t=this.permMod12,i=this.perm,n=this.grad3,o=0,s=0,v=0,l=(e+r)*m,f=((E=Math.floor(e+l))+(g=Math.floor(r+l)))*T,u=e-(E-f),c=r-(g-f),_=c<u?(a=1,0):(a=0,1),d=u-a+T,h=c-_+T,p=u-1+2*T,e=255&E,r=255&g,E=.5-d*d-h*h,g=.5-p*p-(l=c-1+2*T)*l
return 70*((o=0<=(f=.5-u*u-c*c)?(f*=f)*f*(n[f=3*t[e+i[r]]]*u+n[1+f]*c):o)+(s=0<=E?(E*=E)*E*(n[_=3*t[e+a+i[r+_]]]*d+n[1+_]*h):s)+(0<=g?(g*=g)*g*(n[r=3*t[1+e+i[1+r]]]*p+n[1+r]*l):v))},noise3D:function(e,r,a){var t,i,n,o,s,v=this.permMod12,l=this.perm,f=this.grad3,u=(e+r+a)*(1/3),c=((O=Math.floor(e+u))+(D=Math.floor(r+u))+(L=Math.floor(a+u)))*y,_=e-(O-c),d=r-(D-c),h=a-(L-c),p=d<=_?h<=d?(o=n=t=1,s=i=0):n=h<=_?(o=s=i=0,t=1):(o=i=t=0,s=1):d<h?(n=i=t=0,o=s=1):_<h?(n=s=t=0,o=i=1):(o=n=i=1,s=t=0),E=_-t+y,g=d-i+y,m=h-s+y,T=_-n+2*y,A=d-o+2*y,S=h-p+2*y,I=_-1+.5,R=d-1+.5,e=255&O,r=255&D,a=255&L,O=.6-E*E-g*g-m*m,D=.6-T*T-A*A-S*S,L=.6-I*I-R*R-(u=h-1+.5)*u
return 32*(((c=.6-_*_-d*d-h*h)<0?0:(c*=c)*c*(f[c=3*v[e+l[r+l[a]]]]*_+f[1+c]*d+f[2+c]*h))+(O<0?0:(O*=O)*O*(f[s=3*v[e+t+l[r+i+l[a+s]]]]*E+f[1+s]*g+f[2+s]*m))+(D<0?0:(D*=D)*D*(f[p=3*v[e+n+l[r+o+l[a+p]]]]*T+f[1+p]*A+f[2+p]*S))+(L<0?0:(L*=L)*L*(f[a=3*v[1+e+l[1+r+l[1+a]]]]*I+f[1+a]*R+f[2+a]*u)))},noise4D:function(e,r,a,t){var i=this.perm,n=this.grad4,o=(e+r+a+t)*V,s=e-((U=Math.floor(e+o))-(G=(U+(B=Math.floor(r+o))+(H=Math.floor(a+o))+(W=Math.floor(t+o)))*q)),v=r-(B-G),l=a-(H-G),f=t-(W-G),u=0,c=0,_=0,d=0
v<s?u++:c++,l<s?u++:_++,f<s?u++:d++,l<v?c++:_++,f<v?c++:d++,f<l?_++:d++
var h,p,E,g,m,T,A,S,I,R,O,D,L=s-(h=3<=u?1:0)+q,y=v-(p=3<=c?1:0)+q,w=l-(E=3<=_?1:0)+q,N=f-(R=3<=d?1:0)+q,M=s-(g=2<=u?1:0)+2*q,b=v-(m=2<=c?1:0)+2*q,P=l-(T=2<=_?1:0)+2*q,C=f-(O=2<=d?1:0)+2*q,x=s-(A=1<=u?1:0)+3*q,k=v-(S=1<=c?1:0)+3*q,F=l-(I=1<=_?1:0)+3*q,G=255&U,u=255&B,c=255&H,_=255&W,U=.6-L*L-y*y-w*w-N*N,B=.6-M*M-b*b-P*P-C*C,H=.6-x*x-k*k-F*F-(o=f-(D=1<=d?1:0)+3*q)*o,W=.6-(e=s-1+4*q)*e-(r=v-1+4*q)*r-(a=l-1+4*q)*a-(t=f-1+4*q)*t
return 27*(((d=.6-s*s-v*v-l*l-f*f)<0?0:(d*=d)*d*(n[d=i[G+i[u+i[c+i[_]]]]%32*4]*s+n[1+d]*v+n[2+d]*l+n[3+d]*f))+(U<0?0:(U*=U)*U*(n[R=i[G+h+i[u+p+i[c+E+i[_+R]]]]%32*4]*L+n[1+R]*y+n[2+R]*w+n[3+R]*N))+(B<0?0:(B*=B)*B*(n[O=i[G+g+i[u+m+i[c+T+i[_+O]]]]%32*4]*M+n[1+O]*b+n[2+O]*P+n[3+O]*C))+(H<0?0:(H*=H)*H*(n[D=i[G+A+i[u+S+i[c+I+i[_+D]]]]%32*4]*x+n[1+D]*k+n[2+D]*F+n[3+D]*o))+(W<0?0:(W*=W)*W*(n[_=i[1+G+i[1+u+i[1+c+i[1+_]]]]%32*4]*e+n[1+_]*r+n[2+_]*a+n[3+_]*t)))}},n._buildPermutationTable=o,"undefined"!=typeof define&&define.amd&&define(function(){return n}),void 0!==a?a.SimplexNoise=n:"undefined"!=typeof window&&(window.SimplexNoise=n),void 0!==r&&(r.exports=n)},{}],9:[function(e,r,a){"use strict"
e("../glov/client/require.js"),deps.assert=e("assert"),deps.buffer=e("buffer"),deps["gl-mat3/create"]=e("gl-mat3/create"),deps["gl-mat4/create"]=e("gl-mat4/create"),deps["simplex-noise"]=e("simplex-noise"),deps["open-simplex-noise"]=e("open-simplex-noise")},{"../glov/client/require.js":10,assert:11,buffer:12,"gl-mat3/create":1,"gl-mat4/create":2,"open-simplex-noise":6,"simplex-noise":8}],10:[function(e,r,a){"use strict"
var t="undefined"==typeof window?self:window,i=t.deps=t.deps||{}
t.require=function(e){if(!i[e])throw new Error("Cannot find module '"+e+"' (add it to deps.js or equivalent)")
return i[e]}},{}],11:[function(e,r,a){"use strict"
function n(e,r){if(!e)throw r=r||(void 0===e||!1===e?"":JSON.stringify(e)),new Error("Assertion failed"+(r?": "+r:""))}r.exports=n,r.exports.ok=n,r.exports.equal=function(e,r){if(e!==r)throw new Error('Assertion failed: "'+e+'"==="'+r+'"')}},{}],12:[function(e,r,a){"use strict"
a.__esModule=!0,a.Buffer=void 0,(a.Buffer={}).isBuffer=function(e){return!1}},{}]},{},[9]);(function(){function r(s,v,l){function o(a,e){if(!v[a]){if(!s[a]){var t="function"==typeof require&&require
if(!e&&t)return t(a,!0)
if(f)return f(a,!0)
var i=new Error("Cannot find module '"+a+"'")
throw i.code="MODULE_NOT_FOUND",i}var n=v[a]={exports:{}}
s[a][0].call(n.exports,function(e){return o(s[a][1][e]||e)},n,n.exports,r,s,v,l)}return v[a].exports}for(var f="function"==typeof require&&require,e=0;e<l.length;e++)o(l[e])
return o}return r})()({1:[function(e,r,a){r.exports={primary:{fn:"voxels",tiles_per_row:8,tile_res:224,pad:4,tex_res:2048,nudge:[56,60],tile_map:"default"},primary_mask:{fn:"voxels_mask",tiles_per_row:8,tile_res:224,pad:4,tex_res:2048,nudge:[56,60],tile_map:"default"},primary_normal:{fn:"voxels_normal",tiles_per_row:8,tile_res:224,pad:4,tex_res:2048,nudge:[56,60],tile_map:"default"},util:{fn:"voxel_util",tiles_per_row:4,tile_res:124,pad:2,tex_res:512}}},{}],2:[function(e,r,a){"use strict"
var t
e("../../glov/client/hsv").hsvToRGB
e("../../glov/common/vmath").vec3
e("../../common/ids")
e("../../common/ids").TYPE_ITEM
var i=e("../../common/materials_common")
i.CraftClass
i.Mat
var n=e("../tiles_const")
var o=n.LIQUID_TILES
n.TILES
n.FuelRate
n.Tint
r.exports=((t={})[o.WATER]={tile_code:"WATER",def:24,inv:[],name:"Water"},t[o.WATER_FLOW]={tile_code:"WATER_FLOW",def:34,inv:[],name:"Water"},t)},{"../../common/ids":47,"../../common/materials_common":48,"../../glov/client/hsv":54,"../../glov/common/vmath":68,"../tiles_const":42}],3:[function(e,r,a){"use strict"
var t,i,n,o,s
var v=e("../../glov/client/hsv").hsvToRGB
var l=e("../../glov/common/vmath").vec3
var f=e("../../common/ids")
var u=e("../../common/ids").TYPE_ITEM
var c=e("../../common/materials_common")
var _=c.CraftClass
var d=c.Mat
var h=e("../tiles_const")
h.LIQUID_TILES
var p=h.TILES
var E=h.FuelRate
var g=h.Tint
r.exports=((s={})[p.BRICK_CLAY]={tile_code:"BRICK_CLAY",mat:d.STONE,craft_class:_.BRICK,def:28,not_material_source:true,crafted:true},s[p.BRICK_STONE]={tile_code:"BRICK_STONE",mat:d.FANCY_STONE,craft_class:_.BRICK,def:36,crafted:true},s[p.COAL]={tile_code:"COAL",mat:d.COAL,def:4,inv:[{type:u,id:f.ITEM_COAL}],not_material_source:true,crafted:false},s[p.COLORED_HUE0]={tile_code:"COLORED_HUE0",tint_color:v(l(),342,1,1),mat:d.WOOD,def:10,not_material_source:true,crafted:true},s[p.COLORED_HUE1]={tile_code:"COLORED_HUE1",tint_color:v(l(),38,1,1),mat:d.WOOD,def:10,not_material_source:true,crafted:true},s[p.COLORED_HUE2]={tile_code:"COLORED_HUE2",tint_color:v(l(),55,.85,1),mat:d.WOOD,def:10,not_material_source:true,crafted:true},s[p.COLORED_HUE3]={tile_code:"COLORED_HUE3",tint_color:v(l(),134,1,.89),mat:d.WOOD,def:10,not_material_source:true,crafted:true},s[p.COLORED_HUE4]={tile_code:"COLORED_HUE4",tint_color:v(l(),195,.67,1),mat:d.WOOD,def:10,not_material_source:true,crafted:true},s[p.COLORED_HUE5]={tile_code:"COLORED_HUE5",tint_color:v(l(),260,.63,.86),mat:d.WOOD,def:10,not_material_source:true,crafted:true},s[p.CORAL1]={tile_code:"CORAL1",mat:d.CORAL,def:2},s[p.CORAL2]={tile_code:"CORAL2",mat:d.CORAL,def:3,not_material_source:true},s[p.DIRT]={tile_code:"DIRT",below:((t={})[p.STONE]=57,t),mat:d.DIRT,def:8,face:[9,9]},s[p.DIRT_WITH_FLINT]={tile_code:"DIRT_WITH_FLINT",mat:d.DIRT,blueprint:p.DIRT,def:33,inv:[p.DIRT,{type:u,id:f.ITEM_HATCHET,attr1:d.FLINT}],name:"Dirt (+Flint)",unplaceable:true},s[p.GLASS]={tile_code:"GLASS",mat:d.SAND,def:35,tile1:true,no_self:true,alpha_cutout:true,crafted:true},s[p.GRASS]={tile_code:"GRASS",below:((i={})[p.GRASS]=1,i[p.STONE]=58,i),tint:g.GRASS,mat:d.DIRT,def:56,face:[1,9],inv:p.DIRT,not_material_source:true},s[p.INVISIBLE]={tile_code:"INVISIBLE",mat:d.SAND,blueprint_equality:p.GLASS,debug_as:p.AIR,def:43,tile1:true,alpha_cutout:true,no_self:true,force_mesh:true,inv:p.GLASS,not_material_source:true,tangible:true},s[p.LEAVES1]={tile_code:"LEAVES1",tint_color:v(l(),70,1,.76),mat:d.LEAF,def:20,inv:p.LEAVES3,not_material_source:true},s[p.LEAVES2]={tile_code:"LEAVES2",tint_color:v(l(),90,1,.76),mat:d.LEAF,def:20,inv:p.LEAVES3,not_material_source:true},s[p.LEAVES3]={tile_code:"LEAVES3",tint_color:v(l(),105,1,.76),mat:d.LEAF,fuel_rate:E.LEAVES,def:20,inv:p.LEAVES3},s[p.LEAVES4]={tile_code:"LEAVES4",tint_color:v(l(),120,1,.76),mat:d.LEAF,def:20,inv:p.LEAVES3,not_material_source:true},s[p.LEAVES5]={tile_code:"LEAVES5",tint_color:v(l(),140,1,.76),mat:d.LEAF,def:20,inv:p.LEAVES3,not_material_source:true},s[p.ORE_IN_STONE]={tile_code:"ORE_IN_STONE",tint:g.ORE,mat:d.STONE,limited_blueprint:p.STONE,def:5,not_material_source:true,is_stone:true,unlimited_only:true,variable_yield:true},s[p.ORE_IN_STONE_DARK]={tile_code:"ORE_IN_STONE_DARK",tint:g.ORE,mat:d.STONE,limited_blueprint:p.STONE_DARK,def:13,not_material_source:true,is_stone:true,unlimited_only:true,variable_yield:true},s[p.ORE_IN_STONE_LIGHT]={tile_code:"ORE_IN_STONE_LIGHT",tint:g.ORE,mat:d.STONE,limited_blueprint:p.STONE_LIGHT,def:21,not_material_source:true,is_stone:true,unlimited_only:true,variable_yield:true},s[p.ORE_IN_STONE_RED]={tile_code:"ORE_IN_STONE_RED",tint:g.ORE,mat:d.STONE,limited_blueprint:p.STONE_RED,def:22,not_material_source:true,is_stone:true,unlimited_only:true,variable_yield:true},s[p.ORE_IN_VEINIUM]={tile_code:"ORE_IN_VEINIUM",tint:g.ORE,mat:d.STONE,limited_blueprint:p.VEINIUM,def:11,not_material_source:true,is_stone:true,unlimited_only:true,variable_yield:true},s[p.OREDROP_AETHERSTONE]={tile_code:"OREDROP_AETHERSTONE",mat:d.AETHERSTONE,def:4,not_material_source:true,variable_yield:true,name:"Drop Debug: Aetherstone",unplaceable:true},s[p.OREDROP_COBALT]={tile_code:"OREDROP_COBALT",mat:d.COBALT,def:4,not_material_source:true,variable_yield:true,name:"Drop Debug: Cobalt",unplaceable:true},s[p.OREDROP_COPPER]={tile_code:"OREDROP_COPPER",mat:d.COPPER,def:4,not_material_source:true,variable_yield:true,name:"Drop Debug: Copper",unplaceable:true},s[p.OREDROP_EMBERYLLIUM]={tile_code:"OREDROP_EMBERYLLIUM",mat:d.EMBERYLLIUM,def:4,not_material_source:true,variable_yield:true,name:"Drop Debug: Emberyllium",unplaceable:true},s[p.OREDROP_GOLD]={tile_code:"OREDROP_GOLD",mat:d.GOLD,def:4,not_material_source:true,variable_yield:true,name:"Drop Debug: Gold",unplaceable:true},s[p.OREDROP_IRON]={tile_code:"OREDROP_IRON",mat:d.IRON,def:4,not_material_source:true,variable_yield:true,name:"Drop Debug: Iron",unplaceable:true},s[p.OREDROP_MYTHRIL]={tile_code:"OREDROP_MYTHRIL",mat:d.MYTHRIL,def:4,not_material_source:true,variable_yield:true,name:"Drop Debug: Mythril",unplaceable:true},s[p.OREDROP_SILVER]={tile_code:"OREDROP_SILVER",mat:d.SILVER,def:4,not_material_source:true,variable_yield:true,name:"Drop Debug: Silver",unplaceable:true},s[p.OREDROP_TIN]={tile_code:"OREDROP_TIN",mat:d.TIN,def:4,not_material_source:true,variable_yield:true,name:"Drop Debug: Tin",unplaceable:true},s[p.PASSABLE_LEAVES]={tile_code:"PASSABLE_LEAVES",tint_color:v(l(),90,1,.76),mat:d.LEAF,debug_as:p.LEAVES2,def:20,no_self:true,doublesided:true,draw_passable_overlay:true,inv:p.LEAVES3,not_material_source:true},s[p.PLANKS_WOOD]={tile_code:"PLANKS_WOOD",mat:d.WOOD,craft_class:_.WOOD_PLANK,fuel_rate:E.PLANKS,def:31,crafted:true},s[p.PLANKS_WOOD_DARK]={tile_code:"PLANKS_WOOD_DARK",mat:d.DARK_WOOD,craft_class:_.WOOD_PLANK,fuel_rate:E.PLANKS,def:47,crafted:true},s[p.PLANKS_WOOD_LIGHT]={tile_code:"PLANKS_WOOD_LIGHT",mat:d.LIGHT_WOOD,craft_class:_.WOOD_PLANK,fuel_rate:E.PLANKS,def:39,crafted:true},s[p.PLANKS_WOOD_RED]={tile_code:"PLANKS_WOOD_RED",mat:d.RED_WOOD,craft_class:_.WOOD_PLANK,fuel_rate:E.PLANKS,def:55,crafted:true},s[p.PLATED_AETHERSTEEL]={tile_code:"PLATED_AETHERSTEEL",mat:d.AETHERSTEEL,def:41,crafted:true,not_material_source:true,tangible:true},s[p.PLATED_AETHERSTONE]={tile_code:"PLATED_AETHERSTONE",mat:d.AETHERSTONE,def:41,crafted:true,not_material_source:true,tangible:true},s[p.PLATED_BRIGHTSTEEL]={tile_code:"PLATED_BRIGHTSTEEL",mat:d.BRIGHTSTEEL,def:41,crafted:true,not_material_source:true,tangible:true},s[p.PLATED_BRONZE]={tile_code:"PLATED_BRONZE",mat:d.BRONZE,def:41,crafted:true,not_material_source:true,tangible:true},s[p.PLATED_COBALT]={tile_code:"PLATED_COBALT",mat:d.COBALT,def:41,crafted:true,not_material_source:true,tangible:true},s[p.PLATED_COPPER]={tile_code:"PLATED_COPPER",mat:d.COPPER,def:41,crafted:true,not_material_source:true,tangible:true},s[p.PLATED_EMBERYLLIUM]={tile_code:"PLATED_EMBERYLLIUM",mat:d.EMBERYLLIUM,def:41,crafted:true,not_material_source:true,tangible:true},s[p.PLATED_GOLD]={tile_code:"PLATED_GOLD",mat:d.GOLD,def:41,crafted:true,not_material_source:true,tangible:true},s[p.PLATED_IRON]={tile_code:"PLATED_IRON",mat:d.IRON,def:41,crafted:true,not_material_source:true,tangible:true},s[p.PLATED_MUTTAL]={tile_code:"PLATED_MUTTAL",mat:d.MUTTAL,def:41,crafted:true,not_material_source:true,tangible:true},s[p.PLATED_MYTHRIL]={tile_code:"PLATED_MYTHRIL",mat:d.MYTHRIL,def:41,crafted:true,not_material_source:true,tangible:true},s[p.PLATED_SILVER]={tile_code:"PLATED_SILVER",mat:d.SILVER,def:41,crafted:true,not_material_source:true,tangible:true},s[p.PLATED_TIN]={tile_code:"PLATED_TIN",mat:d.TIN,def:41,crafted:true,not_material_source:true,tangible:true},s.prop={def:52,tile1:true,unplaceable:true},s[p.SAND]={tile_code:"SAND",mat:d.SAND,def:18,face:[19,19]},s[p.SNOW]={tile_code:"SNOW",mat:d.DIRT,def:26,face:[27,27],not_material_source:true},s[p.STONE]={tile_code:"STONE",mat:d.STONE,craft_class:_.STONE_RAW,def:16,face:[17,17],is_stone:true},s[p.STONE_DARK]={tile_code:"STONE_DARK",mat:d.STONE,craft_class:_.STONE_RAW,def:14,not_material_source:true,is_stone:true},s[p.STONE_LIGHT]={tile_code:"STONE_LIGHT",mat:d.STONE,craft_class:_.STONE_RAW,def:15,not_material_source:true,is_stone:true},s[p.STONE_RED]={tile_code:"STONE_RED",mat:d.STONE,craft_class:_.STONE_RAW,def:23,not_material_source:true,is_stone:true},s[p.TILLED]={tile_code:"TILLED",above:((n={})[p.TILLED]=8,n[p.TILLED_WATERED]=8,n[p.DIRT]=8,n[p.GRASS]=8,n),mat:d.DIRT,limited_blueprint:p.DIRT,def:59,face:[6,8],inv:p.DIRT,not_material_source:true,unlimited_only:true},s[p.TILLED_WATERED]={tile_code:"TILLED_WATERED",above:((o={})[p.TILLED]=8,o[p.TILLED_WATERED]=8,o[p.DIRT]=8,o[p.GRASS]=8,o),mat:d.DIRT,limited_blueprint:p.DIRT,def:60,face:[7,8],inv:p.DIRT,not_material_source:true,unlimited_only:true},s.unknown={mat:d.DIRT,def:52,tile1:true,inv:[],not_material_source:true,unknown:true,unplaceable:true,next_release:true},s[p.VEINIUM]={tile_code:"VEINIUM",mat:d.STONE,craft_class:_.STONE_RAW,def:12,not_material_source:true,is_stone:true},s[p.WOOD]={tile_code:"WOOD",mat:d.WOOD,craft_class:_.WOOD_RAW,fuel_rate:E.WOOD,def:29,face:[30,30]},s[p.WOOD_BARK]={tile_code:"WOOD_BARK",mat:d.WOOD,blueprint:p.WOOD,def:29,face:[30,30],inv:[p.WOOD,{type:u,id:f.ITEM_FIBER}],name:"Wood",name2:"Old Wood w/ Bark",unplaceable:true},s[p.WOOD_DARK]={tile_code:"WOOD_DARK",mat:d.DARK_WOOD,craft_class:_.WOOD_RAW,fuel_rate:E.WOOD,def:45,face:[46,46]},s[p.WOOD_DARK_BARK]={tile_code:"WOOD_DARK_BARK",mat:d.DARK_WOOD,blueprint:p.WOOD_DARK,def:45,face:[46,46],inv:[p.WOOD_DARK,{type:u,id:f.ITEM_FIBER}],name:"Dark Wood",name2:"Old Dark Wood w/ Bark",unplaceable:true},s[p.WOOD_LIGHT]={tile_code:"WOOD_LIGHT",mat:d.LIGHT_WOOD,craft_class:_.WOOD_RAW,fuel_rate:E.WOOD,def:37,face:[38,38]},s[p.WOOD_LIGHT_BARK]={tile_code:"WOOD_LIGHT_BARK",mat:d.LIGHT_WOOD,blueprint:p.WOOD_LIGHT,def:37,face:[38,38],inv:[p.WOOD_LIGHT,{type:u,id:f.ITEM_FIBER}],name:"Light Wood",name2:"Old Light Wood w/ Bark",unplaceable:true},s[p.WOOD_RED]={tile_code:"WOOD_RED",mat:d.RED_WOOD,craft_class:_.WOOD_RAW,fuel_rate:E.WOOD,def:53,face:[54,54]},s[p.WOOD_RED_BARK]={tile_code:"WOOD_RED_BARK",mat:d.RED_WOOD,blueprint:p.WOOD_RED,def:53,face:[54,54],inv:[p.WOOD_RED,{type:u,id:f.ITEM_FIBER}],name:"Red Wood",name2:"Old Red Wood w/ Bark",unplaceable:true},s)},{"../../common/ids":47,"../../common/materials_common":48,"../../glov/client/hsv":54,"../../glov/common/vmath":68,"../tiles_const":42}],4:[function(e,r,a){"use strict"
a.CORAL_CAVE_SIZE=a.CORAL_CAVE_MAX_HEIGHT=void 0
a.detailGenCoralCave=detailGenCoralCave
a.genSunkenChestProp=genSunkenChestProp
function _extends(){return(_extends=Object.assign?Object.assign.bind():function(e){for(var r=1;r<arguments.length;r++){var a=arguments[r]
for(var t in a)!{}.hasOwnProperty.call(a,t)||(e[t]=a[t])}return e}).apply(null,arguments)}var t=e("../glov/common/util")
var j=t.clamp
var i=t.inherits
var s=t.mod
var n=e("../glov/common/vmath")
var o=n.ivec2
var v=n.ivec3
var l=n.v2add
var f=n.v2floor
var X=n.v3sub
var u=e("../common/globals")
var Z=u.CHUNK_SIZE
var Q=u.CS2
var c=e("../common/ids")
var _=c.ITEM_BERRY
var d=c.ITEM_CARROT
var h=c.ITEM_CHEST_MEDIUM
var p=c.ITEM_CORAL_CRUNCH
var E=c.ITEM_CORD
var g=c.ITEM_CORN
var m=c.ITEM_PLANT
var T=c.ITEM_PUMPKIN
var A=c.ITEM_ROD
var S=c.ITEM_SEA_CANDY
var I=c.ITEM_SPICE
var R=c.ITEM_TOMATO
var O=c.TYPE_ITEM
var D=e("../common/materials_common").Mat
var L=e("./biome_details").TREE_CHECK_CORNERS
var y=e("./detail_gen_base")
var w=y.DetailGenBase
var J=y.tryDeleteProp
var $=y.tryPlaceProp
var N=e("./flora_constants")
var M=N.FLOWER_SEEDS
var b=N.SUNKEN_CHEST
var P=e("./proc_gen")
var C=e("./proc_gen_biomes")
var ee=C.calcBlendWeightsVS
var re=C.world_noise3D
var x=e("./proc_gen_constants").PROP_2x2x2
var k=e("./tiles")
var ae=k.TILE_CORAL1
var te=k.TILE_CORAL2
var ie=k.TILE_PROP_BASE
var ne=k.TILE_WATER
var F=Math.floor,oe=Math.max,se=Math.min
var G=a.CORAL_CAVE_SIZE=240
var ve=20
var U=a.CORAL_CAVE_MAX_HEIGHT=50
var le=v()
function DetailGenCoralCave(e,r,a,t){w.call(this)
var i=t.hexome
this.seed=e
this.owner_hexome=i
f(le,i.pos_world)
var n=P.getVerticalSliceMapData(le).h
this.chest_pos=v(le[0],le[1],n+1)
if(s(this.chest_pos[0],Z)===Z-1)--this.chest_pos[0]
if(s(this.chest_pos[1],Z)===Z-1)--this.chest_pos[1]
if(s(this.chest_pos[2],Z)===Z-1)--this.chest_pos[2]
this.chest_cave_pos=this.chest_pos.slice(0)
this.chest_cave_pos[0]-=2
this.chest_cave_pos[1]-=2;--this.chest_cave_pos[2]
this.size_x=this.size_y=G
this.size_z=U;(r=this.origin=r.slice(0))[2]=n-F(U/2)
var o=r[2]+U-1
this.surface_range=[r[2]-1,o-ve]
this.boundsAlloc(1)
this.boundsPush(this.bounds_idx,r[0],r[1],r[2],r[0]+this.size_x-1,r[1]+this.size_y-1,o)}i(DetailGenCoralCave,w)
DetailGenCoralCave.prototype.type="DetailGenCoralCave"
DetailGenCoralCave.prototype.priority=200
var fe=.5
var ue=.9
var ce=8
var _e=.6
var de=.8
var he=1/(de-_e)
var pe=1/(1-_e)
function genSunkenChestProp(e){var r=[{type:O,id:I,attr3:[D.PUNGENT,D.HOT,D.SAVORY],count:[10,60]},{type:O,id:R,chance:.25,count:[1,20]},{type:O,id:d,chance:.25,count:[1,20]},{type:O,id:T,chance:.25,count:[1,20]},{type:O,id:g,chance:.25,count:[1,20]},{type:O,id:E,chance:.25,count:[1,20]},{type:O,id:A,chance:.25,count:[5,10],attr1:[D.WOOD,D.RED_WOOD,D.DARK_WOOD,D.LIGHT_WOOD]},{type:O,id:m,chance:.25,count:[1,5],attr3:M},{type:O,id:_,chance:.25,count:[3,12],attr1:[D.RED_BERRY,D.BLUE_BERRY,D.YELLOW_BERRY]},{type:O,id:S,chance:.25,count:[1,5]},{type:O,id:p,chance:.25,count:[1,5]}]
var a=[]
for(var t=0;t<r.length;++t){var i=r[t]
var n=i.count
if(Array.isArray(n))n=n[0]+e.range(n[1]-n[0])
if(n<=0)continue
var o=_extends({},i,{count:n})
if(o.chance){if(e.random()>o.chance)continue
delete o.chance}for(var s in o){var v=o[s]
if(Array.isArray(v))o[s]=v[e.range(v.length)]}a.push(o)}return{id:h,size:x,attr3:b,attr1:D.WOOD,contents:a,rot:e.range(4)}}var Ee=[["...","..X",".XX"],["..X",".XO","XOO"],[".XX","XOO","XOO"]]
var ge=v()
var me=.1
var Te=o()
DetailGenCoralCave.prototype.genLocal=function(e){var r=e.vd,a=e.vs,t=e.non_spatial_rand
var i=r.data
if(!i){r.alloc(false)
i=r.data}var n=r.liquid
var o=this.size_x,s=this.size_y,v=this.size_z,l=this.origin,f=this.owner_hexome,u=this.chest_pos,c=this.chest_cave_pos,_=this.surface_range
var d=a.map
var h=r.pos_world
X(ge,h,l)
var p=oe(-ge[0],0)
var E=se(o-ge[0],Z)
var g=oe(-ge[1],0)
var m=se(s-ge[1],Z)
var T=oe(-ge[2],0)
var A=se(v-ge[2],Z)
for(var S=g;S<m;++S){var I=h[1]+S
Te[1]=S
var R=I-l[1]
var O=I-c[1]
var D=O>=0&&O<6
if(D&&O>2)O=5-O
var L=d[S]
for(var y=p;y<E;++y){var w=h[0]+y
Te[0]=y
var N=w-l[0]
var M=w-c[0]
var b=D&&M>=0&&M<6
if(b&&M>2)M=5-M
var P=L[y].h
P=j(P,_[0],_[1])
var C=0
ee(a,Te,false)
for(var x=0;x<a.hexomes.length;++x)if(a.hexomes[x]===f){C=a.blend_weights[x]
break}if((C=2*C-1)<0)continue
var k=C
if(N<3)k*=(N+1)/4
else if(N>=o-3)k*=(o-N)/4
if(R<3)k*=(R+1)/4
else if(R>=s-3)k*=(s-R)/4
for(var F=T;F<=A;++F){var G=h[2]+F
var U=G-l[2]
var B=G-c[2]
var H=y+S*Z+F*Q
if(b&&B>=0&&B<6){if(B>2)B=5-B
var W=i[H]
if(W>=ie)if(!J(r,W,y,S,F))continue
var V=Ee[B][O][M]
if("X"===V){i[H]=ae
if(n)n[H]=0
continue}else if("O"===V){if(W){i[H]=0
if(!n){r.alloc(true)
n=r.liquid}n[H]=ne}continue}}var q=re[0](w*me,I*me,G*me)
var z=(G-P)/ve
if(z>=1)break
if(q<(U<ce?U/ce*fe:z<_e?fe:z<de?fe+(ue-fe)*(z-_e)*he:ue*(1-(z-de)*pe))*k){var Y=i[H]
if(Y>=ie)if(!J(r,Y,y,S,F))continue
i[H]=te
if(n)n[H]=0}}}}if(u[0]>=h[0]&&u[0]<h[0]+Z&&u[1]>=h[1]&&u[1]<h[1]+Z&&u[2]>=h[2]&&u[2]<h[2]+Z){X(le,u,h)
var K=genSunkenChestProp(t)
$(r,le,K,ne)}}
var B=o()
function detailGenCoralCave(e,r,a,t){for(var i=0;i<L.length;++i){l(B,r,L[i])
var n=P.getVerticalSliceMapData(B)
if(n.h>n.water_level-ve)return null}return new DetailGenCoralCave(e,r,a,t)}},{"../common/globals":46,"../common/ids":47,"../common/materials_common":48,"../glov/common/util":66,"../glov/common/vmath":68,"./biome_details":6,"./detail_gen_base":13,"./flora_constants":16,"./proc_gen":29,"./proc_gen_biomes":30,"./proc_gen_constants":31,"./tiles":41}],5:[function(e,r,a){"use strict"
a.PITFALL_SIZE=a.PITFALL_MAX_HEIGHT=void 0
a.detailGenPitfall=detailGenPitfall
var o=e("../glov/common/rand_fast").randFastCreate
var t=e("../glov/common/util").inherits
var i=e("../glov/common/vmath")
var n=i.ivec2
var s=i.ivec3
var v=i.v2add
var G=i.v3sub
var l=e("../common/globals")
var U=l.CHUNK_SIZE
var B=l.CS2
var H=e("../common/ids").ITEM_GRASS_SPIKY
var f=e("./biome_details")
var u=f.pickTreeType
var c=f.TREE_CHECK_CORNERS
var _=e("./detail_gen_base")
var d=_.DetailGenBase
var W=_.tryDeleteProp
var V=_.tryPlaceProp
var h=e("./proc_gen")
var q=e("./proc_gen_constants").PROP_1x1x1
var p=e("./tiles")
var E=p.TILE_LEAVES2
var z=p.TILE_PASSABLE_LEAVES
var Y=p.TILE_PROP_BASE
var K=Math.max,j=Math.min
var g=a.PITFALL_SIZE=10
var m=a.PITFALL_MAX_HEIGHT=32
function DetailGenPitfall(e,r,a){d.call(this)
var t=u(r)
var i=o(e)
this.seed=e
this.leaf_type=t.leaves[i.range(t.leaves.length)]
this.is_pitfall=i.range(2)>0
if(this.is_pitfall)this.leaf_type=E
var n=6+i.range(6)
this.spike_x=4+i.range(2)
this.spike_y=4+i.range(2)
this.size_x=this.size_y=g;(r=this.origin=r.slice(0))[2]-=n
this.boundsAlloc(1)
this.boundsPush(this.bounds_idx,r[0],r[1],r[2],r[0]+this.size_x-1,r[1]+this.size_y-1,r[2]+m-1)}t(DetailGenPitfall,d)
DetailGenPitfall.prototype.type="DetailGenPitfall"
DetailGenPitfall.prototype.priority=200
var X=5
var Z=4.5
var Q=12.25
var J=20.25
var $=4.5
var ee=12.5
var re=16
var ae=s()
DetailGenPitfall.prototype.genLocal=function(e){var r=e.vd,a=e.vs,t=e.non_spatial_rand
var i=r.data
if(!i)return
var n=r.liquid
var o=this.size_x,s=this.size_y,v=this.origin,l=this.leaf_type,f=this.is_pitfall,u=this.spike_x,c=this.spike_y
var _=a.map
var d=r.pos_world
G(ae,d,v)
var h=K(-ae[0],0)
var p=j(o-ae[0],U)
var E=K(-ae[1],0)
var g=j(s-ae[1],U)
var m=K(-ae[2],0)
for(var T=E;T<g;++T){var A=d[1]+T-v[1]
var S=_[T]
for(var I=h;I<p;++I){var R=d[0]+I-v[0]
var O=S[I].h-d[2]
var D=(R-Z)*(R-Z)+(A-Z)*(A-Z)
var L=D<=$
var y=D<=re
var w=y
if(!L&&y)if(t.random()*(re-$)<D-$)w=false
if(w&&O>=0&&O<U)for(var N=O;N<=O;++N){var M=I+T*U+N*B
if(n&&n[M])continue
var b=i[M]
if(!b)continue
if(b>=Y)if(!W(r,b,I,T,O))continue
i[M]=f&&L?z:l}for(var P=j(O,U)-1;P>=m;--P){var C=d[2]+P-v[2]
var x=C<X
if(D<(x?J:ee)){if(D>(x?Q:$))if(t.random()>.25)continue
var k=I+T*U+P*B
if(n&&n[k])continue
var F=i[k]
if(!F)continue
if(F>=Y)if(!W(r,F,I,T,O))continue
if(P<U-1)if(i[k+B]>=Y)continue
if(R===u&&A===c&&0===C)if(P>0&&!i[k-B])i[k]=0
else V(r,[I,T,P],{id:H,size:q,rot:t.range(4)})
else i[k]=0}}}}}
var T=n()
function detailGenPitfall(e,r,a){var t=-Infinity
var i=Infinity
var n=false
for(var o=0;o<c.length;++o){v(T,r,c[o])
var s=h.getVerticalSliceMapData(T)
t=K(t,s.h)
i=j(i,s.h)
if(s.h<s.water_level)n=true}if(t-i>2||n)return null
return new DetailGenPitfall(e,r,a)}},{"../common/globals":46,"../common/ids":47,"../glov/common/rand_fast":65,"../glov/common/util":66,"../glov/common/vmath":68,"./biome_details":6,"./detail_gen_base":13,"./proc_gen":29,"./proc_gen_constants":31,"./tiles":41}],6:[function(e,r,t){"use strict"
t.genWillowV2=t.genPoplarV2=t.genPineV2=t.genOakV2=t.TREE_MAX_HEIGHT=t.TREE_HEIGHT_OFFSET=t.TREE_DIM_HALF=t.TREE_DIM=t.TREE_CHECK_CORNERS=t.STUMP=t.SPRING_3x3=t.SNOW_PINE_FOREST=t.SANDCASTLE=t.ROCK=t.PITFALL=t.MEGA_TREE=t.MARKER=t.FOREST_MEDIUM=t.ENTITY_SPAWN=t.CORAL_CAVE=t.CACTUS2=t.CACTUS1=t.BOULDER=void 0
t.pickTreeType=pickTreeType
t.providerCoralCave=providerCoralCave
t.providerFloatyRocks=providerFloatyRocks
t.providerHillsLlamoo=providerHillsLlamoo
t.providerMegaTree=providerMegaTree
t.providerSpring=providerSpring
t.seedWorld=seedWorld
var a=12
var W=15
var V=t.TREE_DIM=a+2*W
t.TREE_DIM_HALF=V/2
var L=t.TREE_MAX_HEIGHT=70
var q=t.TREE_HEIGHT_OFFSET=5
var i=e("../glov/common/vmath")
var n=i.ivec2
var ee=i.ivec3
var A=i.unit_vec
var O=i.v2add
var D=i.v2distSq
var u=i.v2same
var re=i.v2set
var S=i.v3add
var z=i.v3addScale
var y=i.v3copy
var ae=i.v3distSq
var Y=i.v3floor
var m=i.v3iAdd
var K=i.v3iScale
var te=i.v3set
var R=i.v3sub
var T=i.vec3
var d=i.zero_vec
var v=t.TREE_CHECK_CORNERS=[n(4,4),n(4,8),n(8,8),n(8,4),n(6,6)]
var w=e("assert")
var o=e("../glov/common/rand_alea").mashString
var j=e("../glov/common/rand_fast").randSimpleSpatial
var s=e("../glov/common/util")
var b=s.lerp
var I=s.mod
var N=s.sign
var l=e("open-simplex-noise").makeNoise3D
var f=e("../common/entity_worlds_common").ENT_TYPE_TO_TRAP_ID
var c=e("../common/globals").CHUNK_SIZE
var _=e("../common/ids").ITEM_SPAWNER
var ie=e("../common/voxel_data_common").createUtilVD
var h=e("./biome_detail_coral_cave")
var p=h.CORAL_CAVE_MAX_HEIGHT
var E=h.CORAL_CAVE_SIZE
var g=h.detailGenCoralCave
var M=h.genSunkenChestProp
var P=e("./biome_detail_pitfall")
var C=P.detailGenPitfall
var x=P.PITFALL_MAX_HEIGHT
var k=P.PITFALL_SIZE
var F=e("./detail_gen_base").DETAIL_Z0
var G=e("./detail_generators")
var ne=e("./proc_gen")
var U=e("./proc_gen_biomes")
var B=U.getVerticalSliceById
var H=U.NOISE_DETAIL_IDX
var X=U.world_noise
var Z=e("./proc_gen_constants")
var Q=Z.PROP_1x1x1
var J=Z.SNOW_ELEVATION
var oe=e("./rand_seed").createFast
var $=e("./saplings_shared").saplingPruneForProcgen
var se=e("./tiles")
var ve=se.TILE_AIR
var le=se.TILE_COLORED_HUE0
var fe=se.TILE_GRASS
var ue=se.TILE_LEAVES1
var ce=se.TILE_LEAVES2
var _e=se.TILE_LEAVES3
var de=se.TILE_LEAVES4
var he=se.TILE_LEAVES5
var pe=se.TILE_ORE_IN_STONE
var Ee=se.TILE_ORE_IN_STONE_DARK
var ge=se.TILE_ORE_IN_STONE_LIGHT
var me=se.TILE_ORE_IN_STONE_RED
var Te=se.TILE_SAND
var Ae=se.TILE_SNOW
var Se=se.TILE_STONE
var Ie=se.TILE_STONE_DARK
var Re=se.TILE_STONE_LIGHT
var Oe=se.TILE_STONE_RED
var De=se.TILE_WATER
var Le=se.TILE_WOOD
var ye=se.TILE_WOOD_DARK
var we=se.TILE_WOOD_LIGHT
var Ne=se.TILE_WOOD_RED
var Me=Math.abs,be=Math.ceil,Pe=Math.cos,Ce=Math.floor,xe=Math.max,ke=Math.min,Fe=Math.PI,Ge=Math.round,Ue=Math.sin,Be=Math.sqrt
var He=1
var We=2
var Ve=3
var qe=new Array(1)
function seedWorld(e){var r="bd"+e.seed
for(var a=0;a<qe.length;++a)qe[a]=l(o(""+r+a))}var ze=4
var Ye=100
var Ke=36
var je=4*V
var Xe=V/2
var Ze=120
var Qe=12
var Je=15
var $e=Qe+2*Je
var er=70
var rr=100
var ar=45
var tr=40
var ir=14
var nr=4
var or=8
var sr=[[0,1,Le],[0,2,Le],[1,0,Le],[1,1,Le],[1,2,Le],[1,3,Le],[2,0,Le],[2,1,Le],[2,2,Le],[2,3,Le],[3,1,Le],[3,2,Le]]
var vr=[[1,1,Le],[1,2,Le],[2,1,Le],[2,2,Le]]
var lr=[[2,2,Le]]
var fr=[[0,1,-1],[0,2,-1],[1,0,-2],[1,3,2],[2,0,-2],[2,3,2],[3,1,1],[3,2,1]]
var ur=[[1,2,-1],[2,1,-2],[2,3,2],[3,2,1]]
var cr=[[-1,1,-1],[-1,2,-1],[1,-1,-2],[2,-1,-2],[1,4,2],[2,4,2],[4,1,1],[4,2,1]]
var _r={wood:Le,leaves:[he,de,ue]}
var dr={wood:we,leaves:[ce,_e,ue]}
var hr={wood:ye,leaves:[de,he,_e]}
var pr={wood:Ne,leaves:[de,he,_e]}
var Er=[_r,dr,hr,pr]
var gr=[Ie,Se,Oe,Re]
function rotate(e,r,a,t,i){var n=Ce(r*Pe(e)+a[0])
var o=Ce(r*Ue(e)+a[1])
return te(i,n,o,a[2]+1+t.range(3))}var mr=function(){var u=ee()
var c=ee()
var _=ee()
return function randomWalkFn(e,r,a,t,i,n){R(u,e,r)
c[0]=Me(u[0]+t.range(2))
c[1]=Me(u[1]+t.range(2))
c[2]=Me(u[2])
var o=c[0]+c[1]+c[2]
a.set(e,n)
var s=o
for(var v=0;v<s;v++){var l=t.range(o)
if(l<c[0]){c[0]--
e[0]+=-1*N(u[0])}else if(l<c[0]+c[1]){c[1]--
e[1]+=-1*N(u[1])}else{c[2]--
e[2]+=-1*N(u[2])}a.set(e,n)
for(var f=1;f<15;f++){te(_,e[0],e[1],e[2]-f)
if(a.get(_)!==i)break
a.set(_,0)}o--}}}()
function placeFoot(i,n,e,o,s,v,l,f,u,c,r){var _=(null==s?void 0:s.pos_world)||d
function extendFootRecursive(e,r,a){if(r<a)if(1===v.range(2)){r++
l[Me(n[e][2])-1]+=N(n[e][2])
var t=0
if(s){c[0]=_[0]+l[0]
c[1]=_[1]+l[1]
t=ne.getVerticalSliceMapData(c).h-(u-1)}if(l[2]>t&&l[2]>=0){o.set(l,i)
l[2]=t}if(l[2]>=0)o.set(l,i)
extendFootRecursive(e,r,a)
return}if(r>0){l[0]=f+n[e][0]
l[1]=f+n[e][1]
l[2]++
a=r-1
if(l[2]>=0)o.set(l,i)
extendFootRecursive(e,0,a)}}for(var a=0;a<n.length;++a){l[0]=f+n[a][0]
l[1]=f+n[a][1]
if(s){O(c,_,l)
var t=ne.getVerticalSliceMapData(c)
l[2]=t.h-u+1}else l[2]=0
v.reseed(r+a)
if(l[2]>=0&&l[2]<o.size[2]&&v.range(5)>1){o.set(l,i)
extendFootRecursive(a,0,e)}}}var Tr=function(){var u=ee()
return function placeFootV2fn(n,e,o,s,v,l,r,f){function root(e,r,a){te(u,n+e[0],n+e[1],q)
var t=Ce(s+l.random())
for(var i=0;i<t;++i){v.set(u,o)
if(f&&i<3&&l.random()<f){u[2]++
v.set(u,o)
u[2]--}if(u[2]>0&&l.random()>.5){u[2]--
v.set(u,o)}if(l.random()>.8)r=Me(r-1)
u[r]+=a}}for(var a=0;a<e.length;++a){var t=e[a]
var i=Me(t[2])-1
l.reseed(r+a)
root(t,i,N(t[2]))}}}()
var Ar=ee()
var Sr=n()
var Ir=16
function placeTrunk(e,r,a,t,i,n,o,s){var v=0
var l=0
for(var f=0;f<r.length;++f){v+=r[f][0]
l+=r[f][1]}re(Sr,Ce(v/r.length),Ce(l/r.length))
for(var u=t;u<i;++u){Ar[2]=u
for(var c=0;c<r.length;++c){if(s&&!n.range(s))continue
Ar[0]=e+r[c][0]
Ar[1]=e+r[c][1]
o.set(Ar,a)}}}var Rr=function(){var I=ee()
var R=ee(V/2,V/2,0)
var O=n()
var D=ee(V,V,L)
return function genOakFn(e,r,a,t){var i=ie(D)
var n=oe(e.seed)
var o=a?7:n.range(8)
var s=Ce(o/3)
var v=6+o
var l=t.leaves[n.range(t.leaves.length)]
te(e.pos_world,e.origin[0]-W,e.origin[1]-W,r)
var f=(V-4)/2
var u=Ce(1.8*v)
if(a)u=11+(v=50)
placeTrunk(f,sr,ye,0,v,n,i,Ir)
placeTrunk(f,vr,ye,v,u,n,i,Ir)
var c=6+n.range(8)
var _=new Array(c)
R[2]=v
var d=2*Fe/c
for(var h=0;h<c;h++)_[h]=rotate(h*d,8+o,R,n,ee())
R[2]=u
var p=4+n.range(4)
var E=new Array(c)
d=2*Fe/p
for(var g=0;g<p;g++)E[g]=rotate(g*d,5+s,R,n,ee())
function branching(e,r,a){for(var t=0;t<e;t++){if(a)R[2]=xe(v,R[2]-n.range(u-v-2))
mr(r[t],R,i,n,l,ye)}}R[2]=v-4
var m=500
var T=3.5
d=2*Fe/m
o-=4
for(var A=v-4;A<u+5;A++){R[2]++
if(R[2]<v)o+=2
else o--
if(A>u)T=xe(0,--T)
for(var S=0;S<m;S++){rotate(S*d,8+o,R,n,I)
rotate(S*d,8+o+T*qe[0](e.origin[0]+.25*I[0],e.origin[1]+.25*I[1],r+.25*I[2]),R,n,I)
if(I[2]<u+8)i.set(I,l)}}R[2]=v
branching(c,_,false)
R[2]=u
branching(p,E,true)
placeFoot(ye,cr,2,i,e,n,I,f,r,O)
return i}}()
t.genOakV2=function(){var k=ee()
var F=T()
var G=ee(V/2,V/2,0)
var U=[de,he,_e]
var B=ee(V,V,L)
var H=oe()
return function genOakV2Fn(e,r,a,t){var i=e?e.seed:t
H.reseed(i)
var n=H.uint32()
var o=H.range(8)
var s=Ce(o/3)
var v=6+o
v=xe(1,Ce(a*v))+q
var l=xe(v+1,Ce(v+3*a+(v-q)*H.random()*2))
var f=Ge(5*a)
var u=ie(B)
var c=U[H.range(3)]
for(var _=0;_<3;++_)F[_]=256*H.random()
if(e)te(e.pos_world,e.origin[0]-W,e.origin[1]-W,r)
var d=(V-4)/2
var h=sr
var p=cr
if(a<.25){h=lr
p=ur}else if(a<.45){h=vr
p=fr}placeTrunk(d,h,ye,q,v,H,u,Ir)
var E=6+H.range(8)
var g=new Array(E)
G[2]=v
var m=Ce((8+o)*a)
var T=2*Fe/E
for(var A=0;A<E;A++)g[A]=rotate(A*T,m,G,H,ee())
G[2]=l
var S=4+H.range(4)
var I=new Array(E)
T=2*Fe/S
for(var R=0;R<S;R++)I[R]=rotate(R*T,Ce((5+s)*a),G,H,ee())
function branching(e,r,a){var t=0
for(var i=0;i<e;i++){if(a){G[2]=v+H.range(l-v)
r[i][2]=G[2]+H.range(l-G[2])
t=xe(t,G[2])}mr(r[i],G,u,H,c,ye)}return t}var O=Ce(500*a)
var D=3.5
T=2*Fe/O
var L=8+o
var y=l+f
var w=y-v
var N=xe(v-4,q+1)+1
var M=(L+(v-N+1))/w
for(var b=N;b<=y;b++){if((G[2]=b)<v)L+=1
else{if(b!==N)L-=M
if(L*a<.75)break}for(var P=0;P<O;P++){var C=P*T
rotate(C,(L+D*qe[0](F[0]+.25*b,F[1]+5*C,F[2]+H.random()))*a,G,H,k)
if(k[0]<0||k[1]<0||k[0]>=V||k[1]>=V)continue
k[2]--
if(!u.get(k))u.set(k,c)}}G[2]=v
branching(E,g,false)
G[2]=l
var x=xe(l,branching(S,I,true))
placeTrunk(d,vr,ye,v,x,H,u,Ir)
Tr(d,p,ye,6*a,u,H,n,.5)
$(u)
return u}}()
var Or=function(){var E=n()
var g=ee()
var m=ee()
var T=ee(V/2,V/2,0)
var A=ee(V,V,L)
return function genWillowFn(l,f,e){var u=ie(A)
var c=oe(l.seed)
var r=c.range(12)
var _=12+r
var d=Ce(r/3)
te(l.pos_world,l.origin[0]-W,l.origin[1]-W,f)
var a=(V-4)/2
placeTrunk(a,vr,we,0,_/2,c,u,Ir)
var h=e.leaves[c.range(e.leaves.length)]
function placeDropDown(e,r,a){var t=3+c.range(7+d)
for(var i=0;i<t;i++){te(g,e,r,a-i)
u.set(g,h)}}function placeCrown(e,r,a){var t=(.12+.06*c.range(8+d))*Xe
for(var i=0;i<V;++i)for(var n=0;n<V;++n)for(var o=_-8;o<_+25;++o){var s=Be(ae([i,n,o],[T[0]+e,T[1]+r,T[2]+a]))/t
te(g,i,n,o-Ce(t/2))
var v=.1*qe[0](l.origin[0]+.25*g[0],l.origin[1]+.25*g[1],f+.25*g[2])
if(s<1+v&&s>.75-Me(v)&&T[2]+a+Ce(t/2)<o){u.set(g,h)
if(T[2]+a+Ce(t/2)===o-1&&1===c.range(5))placeDropDown(i,n,o-Ce(t/2))}}}var t=3+c.range(d)
var i=new Array(t)
T[2]=_
for(var n=0;n<t;n++){m[0]=-7+c.range(14+d)
m[1]=-7+c.range(14+d)
m[2]=-4+c.range(6+d)
i[n]=S(ee(),m,T)
placeCrown(m[0],m[1],m[2])}T[2]=_/2
for(var o=0;o<t;o++){i[o][2]--
for(var s=0;s<5;s++)if(u.get(i[o])!==h){i[o][2]++
continue}else{i[o][2]--
break}mr(i[o],T,u,c,h,we)}for(var v=0;v<fr.length;++v){g[0]=a+fr[v][0]
g[1]=a+fr[v][1]
O(E,l.pos_world,g)
var p=ne.getVerticalSliceMapData(E)
g[2]=p.h-f
if(g[2]>=0&&g[2]<u.size[2])u.set(g,fe)}placeFoot(we,fr,0,u,l,c,g,a,f,E)
return u}}()
t.genWillowV2=function(){var M=ee()
var b=ee()
var P=[ce,_e,ue]
var C=T()
var x=ee()
var k=oe()
var F=oe()
var G=T()
var U=T()
var B=T()
var H=V/2
return function genWillowV2Fn(e,r,o,a){var t=e?e.seed:a
k.reseed(t)
var m=P[k.range(3)]
var i=k.uint32()
var n=k.uint32()
var s=k.uint32()
var T=k.uint32()
var v=k.uint32()
var l=25
var f=k.range(12)
for(var u=0;u<3;++u)G[u]=256*k.random()
var c=12+f
var _=(c=Ce(c*o))+q
var A=_+l
var S=ie(ee(V,V,A))
var d=f/3
var h=Ce(d)
var p=Ce(f/3*o)
var E=3+k.range(h)
if(e)te(e.pos_world,e.origin[0]-W,e.origin[1]-W,r)
var g=Ce(c/3)
var I=(V-4)/2
k.reseed(i)
placeTrunk(I,vr,we,q,q+g,k,S,Ir)
function placeDropDown(e,r,a){var t=j(v,e,r,0)*(7+p)
var i=Ce((3+t)*o)
for(var n=0;n<i;n++){te(M,e,r,a-n)
S.set(M,m)}}function placeCrown(e,r,a,t){var i=Ce(e/2)
var n=1.1*e
var o=xe(0,Ce(r-n))
var s=ke(V,be(r+n))
var v=xe(0,Ce(a-n))
var l=ke(V,be(a+n))
var f=t+1
var u=ke(A,be(t+n-i))
var c=false
var _=f
te(B,r,a,t-i)
for(var d=o;d<s;++d){M[0]=d
for(var h=v;h<l;++h){M[1]=h
for(var p=f;p<u;++p){M[2]=p
var E=Be(ae(M,B))/e
z(U,G,M,.25)
var g=.1*qe[0](U[0],U[1],U[2])
if(E<1+g&&E>.75-Me(g)){S.set(M,m)
if(d===r&&h===a)c=true
_=xe(_,p)
if(p===f&&j(T,d,h,0)<.2)placeDropDown(d,h,p)}}}}if(!c){te(M,r,a,_)
S.set(M,m)}}var R=new Array(E)
F.reseed(s)
te(b,V/2,V/2,_)
var O=4+.5*d
for(var D=0;D<E;D++){var L=1+(1+F.random()*O)/7*(H-1)
C[0]=F.random()*(14+p)-7
C[1]=F.random()*(14+p)-7
C[2]=F.random()*(6+p)-4
K(C,o)
Y(x,C)
R[D]=ee(x[0]+b[0],x[1]+b[1],x[2]+b[2])
L=ke(L,R[D][0]+3,R[D][1]+3)
L=ke(L,V-1-R[D][0]+3,V-1-R[D][1]+3)
R[D][2]=xe(R[D][2],q+2)
placeCrown(L*o,R[D][0],R[D][1],R[D][2])}for(var y=0;y<E;y++){R[y][2]--
for(var w=0;w<5;w++)if(S.get(R[y])!==m){R[y][2]++
continue}else{R[y][2]--
break}}b[2]=q+g
for(var N=0;N<E;N++){k.reseed(t+20+N)
if(0===g)b[0]=b[1]=I+2
else{b[0]=I+1+k.range(2)
b[1]=I+1+k.range(2)}mr(R[N],b,S,k,m,we)}Tr(I,0===g?ur:fr,we,4*o,S,k,n,.1)
$(S)
return S}}()
var Dr=function(){var p=ee()
var E=ee(V/2,V/2,0)
var g=n()
var m=ee()
var T=ee(V,V,L)
return function genPineFn(a,t,e,r){var v=ie(T)
var l=oe(a.seed)
var i=l.range(12)
var n=9+i
te(a.pos_world,a.origin[0]-W,a.origin[1]-W,t)
var f=e?Ae:r.leaves[l.range(r.leaves.length)]
function checkHeight(e){O(g,a.pos_world,e)
var r=ne.getVerticalSliceMapData(g)
if(e[2]<=r.h-t)return false
return true}function branch(e,r,a){te(p,E[0],E[1],a)
if(e<=1){p[Me(r)-1]+=N(r)
v.set(p,f)
return}var t=0
for(var i=0;i<e;i++){if(i%3===1&&l.range(10)>1){if(i>e-2){p[Me(r)-1]+=N(r)
v.set(p,f)
p[Me(r)-1]-=N(r)}p[2]--
p[Me(r)-1]+=2*N(r)
v.set(p,f)
p[Me(r)-1]-=2*N(r)
te(m,p[0],p[1],p[2])
m[1-(Me(r)-1)]--
for(var n=0;n<3;n++){v.set(m,f)
m[1-(Me(r)-1)]++}v.set(p,f)}te(m,p[0],p[1],p[2])
if(i<Ce(e/2))t=2*i
else t=2+e-i
t=xe(1,t-l.range(3))
if(i>e-1)t=1
m[Me(r)-1]+=N(r)
if(1!==t)m[1-(Me(r)-1)]-=Ce(t/2)
for(var o=0;o<t;o++){if(!checkHeight(m))return
v.set(m,f)
m[1-(Me(r)-1)]++}p[Me(r)-1]+=N(r)
if(e-2>=i){v.set(p,f)
te(m,p[0],p[1],p[2]+1)
v.set(m,f)
t-=2
t-=l.range(3)
m[1-(Me(r)-1)]-=Ce(t/2)
for(var s=0;s<t;s++){v.set(m,f)
m[1-(Me(r)-1)]++}}}}var o=(V-4)/2
placeTrunk(o,vr,Ne,0,n,l,v,Ir)
E[2]=Ce(2*n)
te(p,E[0],E[1],E[2])
var s=l.range(8)
for(var u=n;u<2*n;u++){te(p,E[0],E[1],u)
if(u>2*n-s){v.set(p,f)
continue}v.set(p,Ne)}for(var c=3+l.range(i/2);c<Ce(1.8*n);c+=2){branch(xe(1,n/2-c/2.5+4+(-2+l.range(5))),1,2+c)
c+=l.range(4)}for(var _=3+l.range(i/2);_<Ce(1.8*n);_+=2){branch(xe(1,n/2-_/2.5+4+(-2+l.range(5))),-1,2+_)
_+=l.range(4)}for(var d=3+l.range(i/2);d<Ce(1.8*n);d+=2){branch(xe(1,n/2-d/2.5+4+(-2+l.range(5))),-2,2+d)
d+=l.range(4)}for(var h=3+l.range(i/2);h<Ce(1.8*n);h+=2){branch(xe(1,n/2-h/2.5+4+(-2+l.range(5))),2,2+h)
h+=l.range(4)}te(p,E[0],E[1],E[2])
placeFoot(Ne,fr,1,v,a,l,p,o,t,g)
return v}}()
t.genPineV2=function(){var T=ee()
var A=ee(V/2,V/2,0)
var S=n()
var I=[de,he,_e]
var R=oe()
return function genPineV2Fn(a,t,e,r,i){var n=a?a.seed:r
R.reseed(n)
var o=R.uint32()
var s=R.range(12)
var v=9+s
v=1+Ce(e*v)+q
var f=ie(ee(V,V,L+q))
if(a)te(a.pos_world,a.origin[0]-W,a.origin[1]-W,t)
var u=i?Ae:I[R.range(3)]
function checkHeight(e){if(!a)return true
O(S,a.pos_world,e)
var r=ne.getVerticalSliceMapData(S)
if(e[2]<=r.h-t)return false
return true}function branch(e,r,a){var t=ee()
te(T,A[0],A[1],a)
if(e<=1){T[Me(r)-1]+=N(r)
if(!f.get(T))f.set(T,u)
return}var i=0
for(var n=0;n<e;n++){if(n%3===1&&R.range(10)>1){if(n>e-2){T[Me(r)-1]+=N(r)
if(!f.get(T))f.set(T,u)
T[Me(r)-1]-=N(r)}T[2]--
T[Me(r)-1]+=2*N(r)
if(!f.get(T))f.set(T,u)
T[Me(r)-1]-=2*N(r)
te(t,T[0],T[1],T[2])
t[1-(Me(r)-1)]--
for(var o=0;o<3;o++){if(!f.get(T))f.set(t,u)
t[1-(Me(r)-1)]++}if(!f.get(T))f.set(T,u)}y(t,T)
if(n<Ce(e/2))i=2*n
else i=2+e-n
i=xe(1,i-R.range(3))
if(n>e-1)i=1
t[Me(r)-1]+=N(r)
if(1!==i)t[1-(Me(r)-1)]-=Ce(i/2)
for(var s=0;s<i;s++){if(!checkHeight(t))return
if(!f.get(t))f.set(t,u)
t[1-(Me(r)-1)]++}T[Me(r)-1]+=N(r)
var v=R.range(3)
if(e-2>=n){if(!f.get(T))f.set(T,u)
te(t,T[0],T[1],T[2]+1)
if(!f.get(t))f.set(t,u)
i-=2
i-=v
t[1-(Me(r)-1)]-=Ce(i/2)
for(var l=0;l<i;l++){if(!f.get(t))f.set(t,u)
t[1-(Me(r)-1)]++}}}}var l=(V-4)/2
placeTrunk(l,vr,Ne,q,v,R,f,Ir)
A[2]=Ce(2*v)-q
te(T,A[0],A[1],A[2])
var c=Ge(R.range(8)*e)
for(var _=v;_<A[2];_++){te(T,A[0],A[1],_)
if(_>2*v-c){f.set(T,u)
continue}f.set(T,Ne)}var d=4*e
for(var h=-2;h<3;h++){R.reseed(n+h)
var p=q+1+Ce(e*(3+R.range(s/2)))
var E=Ce(1.8*v)-q
for(var g=p;g<E;g+=2){var m=(-2+R.range(5))*e
branch(xe(1,d+(v/2-g/2.5)+m),h,2+g)
g+=R.range(4)}}Tr(l,fr,Ne,3*e,f,R,o,0)
$(f)
return f}}()
var Lr=function(){var d=ee()
var h=n()
var p=ee(V/2,V/2,0)
var E=ee(V,V,L)
return function genPoplarFn(e,r,a){var t=ie(E)
var i=oe(e.seed)
var n=30+i.range(12)
te(e.pos_world,e.origin[0]-W,e.origin[1]-W,r)
var o=a.leaves[i.range(a.leaves.length)]
var s=.4*(2+i.range(3))*Xe
p[2]=n
for(var v=0;v<V;++v)for(var l=0;l<V;++l)for(var f=n-25;f<n+15;++f){var u=xe(n-25+3,ke(f,n+5-5))
var c=Be(ae([v,l,f],[p[0],p[1],u])/s)
if(c<1)if(i.range(7)*c<2){te(d,v,l,f)
t.set(d,o)}}var _=(V-4)/2
placeTrunk(_,vr,Le,0,n,i,t,Ir)
placeFoot(Le,fr,1,t,e,i,d,_,r,h)
return t}}()
t.genPoplarV2=function(){var O=ee()
var D=T()
var L=[he,de,ue]
var y=oe()
var e=.29
var w=e*e
var r=5
var N=Ce(V/2-.5-r)
var M=be(V/2-.5+r)
return function genPoplarV2Fn(e,r,a,t){var i=e?e.seed:t
y.reseed(i)
var n=y.uint32()
var o=y.uint32()
var s=30+y.range(12)
var v=xe(1,Ce(a*s))+q
var l=xe(1,s-25)
var f=q+Ce(b(a,1,l))
var u=a<.5?1:2
var c=15
var _=ie(ee(V,V,v+c))
if(2===u)te(D,V/2-.5,V/2-.5,0)
else te(D,V/2,V/2,0)
if(e)te(e.pos_world,e.origin[0]-W,e.origin[1]-W,r)
var d=L[y.range(3)]
var h=xe((3+3*y.random())*a,2)
var p=h*h
var E=1/p
for(var g=f;g<v+c;++g){var m=xe(f+3*a,ke(g,v))
O[2]=g
for(var T=N;T<=M;++T){O[1]=T
for(var A=N;A<=M;++A){O[0]=A
var S=y.random()
D[2]=m
var I=ae(O,D)
if(I<=p)if(S*S*I*E<w)_.set(O,d)}}}var R=(V-4)/2
y.reseed(o)
placeTrunk(R,2===u?vr:lr,Le,q,v,y,_,2===u?Ir:0)
Tr(R,2===u?fr:ur,Le,3*a,_,y,n,0)
$(_)
return _}}()
function sampleNoise(e,r,a,t){return X[e].noise2D(a*r,t*r)}function spikyRockNoise(e,r){var a
var t
a=sampleNoise(1,.05,e,r)
t=sampleNoise(2,.05,e,r)
return sampleNoise(2,.05,e+=a,r+=t)}var yr=ee()
function dropLiana(e,r,a,t,i){y(yr,e)
var n=2+t.range(r)
for(var o=0;o<n;++o){yr[2]--
if(yr[2]<0||i.get(yr))return
i.set(yr,a)}}var wr=function(){var A=ee()
var S=ee()
var I=ee($e/2,$e/2,0)
var R=[he,de,ue,ce,_e]
var O=ee($e,$e,er)
return function genFloatyRockFn(e){var u=ie(O)
var c=oe(e.seed)
var r=e.provider_data.height
var a=c.uint32()
var _=R[c.range(5)]
var t=ne.getVerticalSliceMapData(e.origin).h
te(e.pos_world,e.origin[0],e.origin[1],t)
var i=gr[Ce(a/3)%gr.length]
var n=fe
if(t>=J)_=n=Ae
function smallTree(e){var r=3+c.range(3)
var a=5
var t=3+c.range(3)
if(e[0]-r<0||e[1]-r<0||e[2]-1<0||e[0]+r>$e||e[1]+r>$e||e[2]+a+t>er)return
y(S,e)
S[2]++
var i=3
var n=c.range(2)
for(var o=-Ce(r/2);o<Ce(r/2)+1;++o){S[n]=e[n]+o
if(u.get(S)){u.set(S,Le)
S[2]++}else{u.set(S,Le)
S[2]--
if(u.get(S))S[2]++}if(1===c.range(i)){i++
u.set(S,Le)
S[Me(n-1)]+=1===c.range(2)?-1:1}u.set(S,Le)}y(S,e)
for(var s=0;s<t;++s){S[2]++
if(1===c.range(3)){u.set(S,Le)
S[c.range(2)]+=1===c.range(2)?-1:1}u.set(S,Le)}if(S[0]-r<0||S[1]-r<0||S[2]-1<0||S[0]+r>$e||S[1]+r>$e)return
for(var v=-r;v<r+1;++v)for(var l=-r;l<r+1;++l)for(var f=0;f<a;++f)if(.5*(v*v+l*l)<r-f+c.range(2)){te(S,e[0]+v,e[1]+l,e[2]+f+t)
u.set(S,_)
if(0===f&&1===c.range(10))dropLiana(S,2,_,c,u)}}var o=e.provider_data.radius
I[2]=r
for(var s=0;s<$e;++s)for(var v=0;v<$e;++v)for(var l=0;l<er;++l){te(S,s,v,l)
var f=Be(D(S,I)/o)
var d=er-l
if(Me(spikyRockNoise(s+e.origin[0],v+e.origin[1]))*(3+f*f*-1)/2>d/35&&f<2+c.range(2)&&5*Me(sampleNoise(2,.02,s+e.origin[0],v+e.origin[1]))<d){te(A,s,v,l-r)
if(l-r>0)u.set(A,i)}}for(var h=0;h<V;h++)for(var p=0;p<V;p++)for(var E=er;E>0;E--){te(A,h,p,E)
if(u.get(A)===i){te(A,h,p,E)
u.set(A,n)
if(1===c.range(80))smallTree(A)
break}}for(var g=0;g<$e;g++)for(var m=0;m<$e;m++)for(var T=0;T<er;T++){te(A,g,m,T)
if(u.get(A)===i){if(1===c.range(20))dropLiana(A,15,_,c,u)
break}}return u}}()
var Nr=function(){var p=ee()
var E=ee()
var g=ee()
var m=ee()
var T=ee()
var A=ee()
var S=[he,de,ue,ce,_e]
var I=[]
return function genLianafn(e){var r=oe(e.seed)
var a=S[r.range(5)]
y(E,e.provider_data.start_pos)
y(g,e.provider_data.end_pos)
var t=ne.getVerticalSliceMapData(E).h
var i=ne.getVerticalSliceMapData(g).h
E[2]=er+t-E[2]
g[2]=er+i-g[2]
if(t>=J||i>=J)a=Ae
if(Me(E[0])-Me(g[0])>40||Me(E[1])-Me(g[1])>40||Me(E[2])-Me(g[2])>40){te(m,0,0,0)
return ie(m)}te(e.pos_world,$e/2+ke(E[0],g[0]),$e/2+ke(E[1],g[1]),ke(E[2]-6,g[2])-6)
R(m,E,g)
te(A,N(m[0]),N(m[1]),N(m[2]))
m[0]=Me(m[0])
m[1]=Me(m[1])
m[2]=Me(m[2])
var n=3
te(T,m[0]+1,m[1]+1,m[2]+1+n)
var o=ie(T)
var s=A[2]>0?0:m[2]
var v
var l=m[0]+m[1]+m[2]
if(0===l)return o
var f=l/m[0]
var u=l/m[1]
var c=l/m[2]
I=[]
for(var _=0;_<l;++_){v=s/m[2]*2
var d=false
if(_%f<1){I.push(0)
d=true}if(_%u<1){I.push(1)
d=true}if(_%c*(2-v)<1){I.push(2)
s+=A[2]
d=true}if(!d)l++}te(p,A[0]>0?0:m[0],A[1]>0?0:m[1],A[2]>0?n:m[2]+n)
o.set(p,a)
for(var h=0;h<I.length;++h){p[I[h]]+=A[I[h]]
if(p[0]<0||p[0]>m[0]||p[1]<0||p[1]>m[1]||p[2]<0||p[2]>m[2]+n){p[I[h]]-=A[I[h]]
continue}if(1===r.range(25))dropLiana(p,5,a,r,o)
o.set(p,a)}return o}}()
var Mr=30
var br=function(){var h=ee()
var p=n()
var E=ee(ir,ir,Mr)
return function genStumpFn(e,r,a){var t=ie(E)
var i=oe(e.seed)
var n=3+i.range(3)
var o
var s
var v=a.wood
var l
var f=[]
if(i.range(100)<1)n+=i.range(15)
if(a===_r){o=vr
s=fr
l=1}else if(a===pr){o=vr
s=fr
l=1}else if(a===dr){o=vr
s=fr
l=1}else{o=sr
s=cr
l=2}te(e.pos_world,e.origin[0],e.origin[1],r)
var u=(ir-4)/2
for(var c=0;c<o.length;++c)f[c]=n+i.range(3)
for(var _=0;_<n+3;++_){h[2]=_
for(var d=0;d<o.length;++d){h[0]=u+o[d][0]
h[1]=u+o[d][1]
if(f[d]<_)continue
t.set(h,v)}}placeFoot(v,s,l,t,e,i,h,u,r,p)
return t}}()
var Pr=function(){var _=ee()
var d=ee()
var h=ee()
var p=ee()
var E=[ue,ce,_e,de,he]
var g=ee(je,je,Ze)
return function genMegaMapleFn(v,l){var u=oe(v.seed)
var c=ie(g)
var f=E[u.range(5)]
te(v.pos_world,v.origin[0]-Ke,v.origin[1]-Ke,l-10)
te(_,je/2,je/2,10)
function randomBranch(e,r){R(h,e,r)
p[0]=Me(h[0]+u.range(2))
p[1]=Me(h[1]+u.range(2))
p[2]=Me(h[2])
var a=p[0]+p[1]+p[2]
var t=a
for(var i=0;i<t;i++){var n=u.range(a)
if(n<p[0]){p[0]--
e[0]+=-1*N(h[0])}else if(n<p[0]+p[1]){p[1]--
e[1]+=-1*N(h[1])}else if(n<a){p[2]--
e[2]+=-1*N(h[2])}a--
var o=5
for(var s=e[0]-o;s<e[0]+o;s++)for(var v=e[1]-o;v<e[1]+o;v++)for(var l=e[2]-o;l<e[2]+o;l++){te(d,s,v,l)
var f=Be(ae([s,v,l],e))
if(d[2]>=0&&f<3-ke(2,a/20))c.set(d,Le)}}}function placeCrown(e){var r=15+u.range(15)
e[2]-=r-3
for(var a=e[0]-r;a<e[0]+r;++a)for(var t=e[1]-r;t<e[1]+r;++t)for(var i=e[2]-r;i<e[2]+r;++i){var n=Be(ae([a,t,i],[e[0],e[1],e[2]]))
te(d,a,t,i)
var o=2*qe[0](v.origin[0]+.2*d[0],v.origin[1]+.2*d[1],l+.2*d[2])
var s=4*qe[0](v.origin[0]+.04*d[0],v.origin[1]+.04*d[1],l+.04*d[2])
if(n<r-o&&n>r-(o+3)&&n>.75-Me(o)&&e[2]+r/1.5+s<i)if(d[2]>=0&&d[2]<Ze&&d[0]>=0&&d[0]<je&&d[1]>=0&&d[1]<je)c.set(d,f)}e[2]+=r}function branch(e,r,a,t){var i=a+u.range(5)
var n=new Array(i)
var o=u.range(60)
var s=2*Fe/(i+o)
for(var v=0;v<i;v++){n[v]=rotate(u.range(o)*s,e,d,u,ee())
m(n[v],[0,0,r-10])
if(t)placeCrown(n[v])
y(d,_)
randomBranch(n[v],d,t)}}var e=0
var r=0
for(var a=0;a<70;a++){switch(a){case 10:y(d,_)
branch(30,-(15+u.range(5)),10,false)
break
case 30:y(d,_)
branch(35,u.range(20),1,true)
break
case 35:y(d,_)
branch(25,u.range(20),1,true)
break
case 40:y(d,_)
branch(20,u.range(20),1,true)
break
case 55:y(d,_)
branch(15,u.range(20),1,true)
break
case 65:y(d,_)
branch(10,u.range(20),1,true)}var t=qe[0](v.origin[0]+.1*_[0],v.origin[1]+.1*_[1],l+.1*_[2])
if(t>.15)_[0]++
else if(t<-.15)_[0]--
var i=qe[0](v.origin[0]+.1*(_[0]+10),v.origin[1]+.1*(_[1]+10),l+.1*(_[2]+10))
if(i>.15)_[1]++
else if(i<-.15)_[1]--
if(qe[0](v.origin[0]+.1*(_[0]+20),v.origin[1]+.1*(_[1]+20),l+.1*(_[2]+20))>-.8)_[2]++
if(10===++e){if(r>=_[2])_[2]++
r=_[2]
e=0}for(var n=_[0]-7;n<_[0]+7;n++)for(var o=_[1]-7;o<_[1]+7;o++)for(var s=_[2];s<_[2]+7;s++){te(d,n,o,s)
if(Be(ae([n,o,s],_))<7-ke(7,a/14))c.set(d,Le)}}placeCrown(_)
return c}}()
var Cr=[]
Cr[Re]=ge
Cr[Se]=pe
Cr[Ie]=Ee
Cr[Oe]=me
var xr=function(){var Z=ee()
var Q=ee()
var J=n()
var $=[_e,de,he]
return function genBoulderfn(l,f){var u=oe(l.seed)
var e=u.uint32()
var c=$[e%3]
var _=gr[Ce(e/3)%gr.length]
var n=1
var o=new Array(u.range(10)+25)
for(var r=0;r<o.length;r++){o[r]=ee()
te(o[r],u.range(tr),u.range(tr),u.range(ar))}te(o[0],tr/2,tr/2,10)
var s=[]
s.push(0)
var a=[]
var v=[]
for(var t=0;t<tr;t++)for(var i=0;i<tr;i++)for(var d=ar;d>0;d--){var h=Infinity
var p=Infinity
te(Z,t,i,d)
for(var E=0;E<o.length;E++){var g=ae(o[E],Z)
if(h>g){p=E
h=g}}if(0===t||0===i||0===d||t===tr-1||i===tr-1||i===ar-1){if(void 0===v[p])v[p]=1
v[p]++}a.push(p)}function addRandomCell(){var e=u.range(n)
var r=Infinity
var a=Infinity
for(var t=0;t<o.length;t++){if(-1!==s.indexOf(t))continue
if(v[t]>225)continue
var i=ae(o[t],o[s[e]])
if(r>i){a=t
r=i}}n++
s.push(a)}var m=u.range(5)
for(var T=0;T<m;T++)addRandomCell()
var A=-Infinity
var S=-Infinity
var I=-Infinity
var R=Infinity
var O=Infinity
var D=Infinity
var L=0
for(var y=0;y<tr;y++)for(var w=0;w<tr;w++)for(var N=ar;N>0;N--){if(-1!==s.indexOf(a[L])){if(y<R)R=y
if(y>A)A=y
if(w<O)O=w
if(w>S)S=w
if(N<D)D=N
if(N>I)I=N}L++}var M=A-R
var b=S-O
var P=I-D
var C=ie(ee(M+1,b+1,P+20))
function destroyUpwards(e){for(var r=0;r<e;r++){if(Z[2]===ar-1)return
C.set(Z,0)
Z[2]++}}te(l.pos_world,l.origin[0]+R,l.origin[1]+O,f+D-5)
for(var x=L=0;x<tr;x++)for(var k=0;k<tr;k++)for(var F=ar;F>0;F--){if(-1!==s.indexOf(a[L])){te(Z,x-R,k-O,F-D)
var G=false
re(J,l.pos_world[0]+Z[0],l.pos_world[1]+Z[1])
var U=ne.getVerticalSliceMapData(J)
if(l.pos_world[2]+Z[2]-1<U.water_level)G=true
if((0===x||0===k||x===tr-1||k===tr-1)&&u.range(20)<1)destroyUpwards(20)
else if(!G){C.set(Z,_)
var B=ae(Z,o[0])
if(u.range(B)<1)C.set(Z,Cr[_])}else{C.set(Z,0)
Z[2]++
C.set(Z,0)
Z[2]++
C.set(Z,0)
Z[2]++
if(u.range(3)>0)destroyUpwards(u.range(4))}}L++}function smallPine(e){var r=u.range(10)
var a=5+r
var t=3+u.range(3)
var i=1+u.range(r/2)
if(e[0]<=i||e[0]>=M-i||e[1]<=i||e[1]>=b-i)return
e[2]++
C.set(e,Le)
for(var n=0;n<a;n++){e[2]++
for(var o=e[0]-10;o<e[0]+10;o++)for(var s=e[1]-10;s<e[1]+10;s++){te(Q,o,s,e[2])
var v=2*qe[0](l.origin[0]+4*Q[0],l.origin[1]+4*Q[1],f+4*Q[2])
if(ae(e,Q)+v<i*(1-n/a)*(t-n%t))if(C.get(Q)!==_)C.set(Q,c)}if(C.get(e)!==_)C.set(e,Le)}e[2]++
C.set(e,c)}var H=5+u.range(20)
var W=600
function checkNeighbours(){--Z[0]
if(C.get(Z))return false
Z[0]+=2
if(C.get(Z))return false;--Z[0];--Z[1]
if(C.get(Z))return false
Z[1]+=2
if(C.get(Z))return false;--Z[1]
C.set(Z,0)
return true}function checkKernel(e){if(C.data[e+1]&&C.data[e-1]&&C.data[e-M]&&C.data[e+M]&&C.data[e-M*b]&&C.data[e-M*b])return
C.data[e]=0}var V=M*b*P
var q=.04*V+u.range(.04*V)
for(var z=0;z<q;z++)checkKernel(u.range(V))
for(var Y=0;Y<M+1;Y++)for(var K=0;K<b+1;K++)for(var j=P;j>0;j--){te(Z,Y,K,j)
if(C.get(Z)===_){re(J,l.pos_world[0]+Z[0],l.pos_world[1]+Z[1])
var X=ne.getVerticalSliceMapData(J)
if(checkNeighbours())continue
te(Z,Y,K,j)
if(u.range(H)>1&&Z[2]+l.pos_world[2]>X.h){C.set(Z,fe)
if(u.range(W)<1)smallPine(Z)}break}}return C}}()
var kr=6
var Fr=function(){var m=nr
var T=nr
var A=m*T
var S=[0,m-1,A-1,A-m]
var I=[1,m,-1,-m]
var R=[m,-1,-m,1]
return function genRockFn(e,r){var a=oe(e.seed)
var t=3+a.range(4)
w(t<=kr)
var i=ie(ee(m,T,t))
var n=i.data
for(var o=0;o<A;++o)n[o]=Se
for(var s=1;s<t;++s){var v=s*A
for(var l=0;l<A;++l)n[v+l]=n[v+l-A]
if(s===T/2)for(var f=0;f<4;++f)if(n[v+S[f]])n[v+S[f]]=0
var u=a.range(4)
var c=v+S[u]
var _=I[u]
var d=R[u]
var h=1&u?T:m
var p=1&u?m:T
if(n[c]&&n[c+_*(h-1)])n[c]=n[c+_*(h-1)]=0
else for(var E=0;E<h;++E)for(var g=0;g<p;++g)if(n[c+E*_+g*d]){n[c+E*_+g*d]=0
break}}te(e.pos_world,e.origin[0]+4,e.origin[1]+4,r)
return i}}()
var Gr=function(){var g=T()
return function genSandCastleFn(e,r){var a=T()
var t=oe(e.seed)
var i=6+t.range(4)
var n=5+t.range(3)
var o=ie(T(n,n,i+3))
for(var s=0;s<n;++s)for(var v=0;v<n;++v)for(var l=0;l<i;++l){te(a,s,v,l)
if(0===s||0===v||s===n-1||v===n-1){if(l===i-1&&(s+v)%2===1||l===Ce(i/2)&&(s===n/2||v===n/2))continue
o.set(a,Te)}}var f=t.range(3)
for(var u=i-1;u<i+f;++u){te(a,0,0,u)
o.set(a,Te)
te(a,0,n-1,u)
o.set(a,Te)
te(a,n-1,n-1,u)
o.set(a,Te)
te(a,n-1,0,u)
o.set(a,Te)}te(a,Ce(n/2),Ce(n/2),0)
S(a,e.origin,a)
var c=Infinity
var _=ne.getVerticalSliceMapData(a)
c=ke(_.h,c)
a[0]+=1
_=ne.getVerticalSliceMapData(a)
c=ke(_.h,c)
a[1]+=1
_=ne.getVerticalSliceMapData(a)
c=ke(_.h,c);--a[0]
_=ne.getVerticalSliceMapData(a)
c=ke(_.h,c)
te(a,Ce(n/2),Ce(n/2),Me(c+1-r))
te(e.pos_world,e.origin[0],e.origin[1],ke(c+1,r))
if(I(a[0]+e.origin[0],16)<15&&I(a[1]+e.origin[1],16)<15){var d=M(t)
d.prop_underwater=true
d.pos=a.slice(0)
y(g,a)
o.alloc(true)
for(var h=0;h<2;h++){for(var p=0;p<2;p++){for(var E=0;E<2;E++){o.set(g,ve,false)
o.set(g,De,true)
g[2]++}g[1]++
g[2]-=2}g[0]++
g[1]-=2}if(!o.props)o.props=[]
o.props.push(d)}return o}}()
function pickTreeType(e){var r=0
var a=-1
for(var t=0;t<Er.length;++t){var i=X[H].noise2D(100*t+.001*e[0],.001*e[1])
if(i>a){a=i
r=t}}return Er[r]}var Ur=[n(1,1),n(1,16),n(16,16),n(16,1),n(8,8),n(0,8),n(8,0)]
var Br=n()
function genForestMedium(e){var r=-Infinity
var a=Infinity
var t=false
for(var i=0;i<v.length;++i){O(Br,e.origin,v[i])
var n=ne.getVerticalSliceMapData(Br)
r=xe(r,n.h)
a=ke(a,n.h)
if(n.h<n.water_level)t=true}if(r-a>2||t)return Fr(e,a)
else{var o=pickTreeType(e.pos_world)
if(oe(e.seed).range(100)>1)if(o===pr)return Dr(e,a,false,pr)
else if(o===_r)return Lr(e,a,_r)
else if(o===dr)return Or(e,a,dr)
else return Rr(e,a,false,hr)
else return br(e,a,o)}}function genSnowPineForest(e){var r=-Infinity
var a=Infinity
var t=false
var i=0
var n=0
for(var o=0;o<v.length;++o){O(Br,e.origin,v[o])
var s=ne.getVerticalSliceMapData(Br)
i+=s.surface===Ae?1:0
n+=s.surface===fe?1:0
r=xe(r,s.h)
a=ke(a,s.h)
if(s.h<s.water_level)t=true}if(r-a>4||t)return Fr(e,a)
else{if(i>4)return Dr(e,a,true,pr)
if(n>1)return Dr(e,a,false,pr)
return Fr(e,a)}}var Hr=.8*tr
var Wr=.2*tr
var Vr=[n(Wr,Wr),n(Wr,Hr),n(Hr,Wr),n(Hr,Hr)]
function genBoulders(e){var r=-Infinity
var a=Infinity
for(var t=0;t<Vr.length;++t){O(Br,e.origin,Vr[t])
var i=ne.getVerticalSliceMapData(Br)
r=xe(r,i.h)
a=ke(a,i.h)}if(r-a>50)return Fr(e,a)
else return xr(e,a)}function genStumps(e){var r=-Infinity
var a=Infinity
for(var t=0;t<v.length;++t){O(Br,e.origin,v[t])
var i=ne.getVerticalSliceMapData(Br)
r=xe(r,i.h)
a=ke(a,i.h)}return br(e,a,hr)}function genMegaTree(e){var r=Infinity
for(var a=0;a<Ur.length;++a){O(Br,e.origin,Ur[a])
Br[0]+=Ke
Br[1]+=Ke
var t=ne.getVerticalSliceMapData(Br)
r=ke(r,t.h)}return Pr(e,r)}function genRockOnly(e){var r=Infinity
for(var a=0;a<v.length;++a){O(Br,e.origin,v[a])
var t=ne.getVerticalSliceMapData(Br)
r=ke(r,t.h)}return Fr(e,r)}var qr=[n(0,0),n(0,0),n(or,0),n(or/2,or/2),n(or/2,0),n(0,or/2),n(or/2,or),n(or,or/2),n(0,or),n(or,or)]
function genSandCastleOnly(e){var r=-Infinity
var a=Infinity
for(var t=0;t<qr.length;++t){O(Br,e.origin,qr[t])
var i=ne.getVerticalSliceMapData(Br)
r=xe(r,i.h)
a=ke(a,i.h)}if(r-a>2)return Fr(e,a)
else return Gr(e,a)}var zr
function genMarker(e){var r=ne.getVerticalSliceMapData(e.origin).h+1
if(!zr){var a=(zr=ie(ee(3,1,5))).data
for(var t=0;t<5;++t)a[1+3*t]=le+t
a[3]=le
a[5]=le}te(e.pos_world,e.origin[0]-1,e.origin[1],r)
return zr}var Yr=12
var Kr=7
var jr=[ue,ce,_e]
var Xr=[1,Kr,-1,-Kr]
var Zr=ee(Kr,Kr,Yr)
function genCactus1(e){var r=ne.getVerticalSliceMapData(e.origin)
if(r.h<r.water_level)return ie(A)
var a=Kr
var t=a*a
var i=oe(e.seed)
var n=jr[i.range(jr.length)]
var o=5+i.range(5)
var s=ie(Zr)
s.alloc(true)
var v=s.data
var l=(a-1)/2
var f=l+l*a
for(var u=0;u<o;++u)v[f+u*t]=n
var c=i.range(4)
var _=Xr[c]
function doArm(){var e=f+_
var r=2+i.range(ke(o-4,4))
var a=r+2+i.range(xe(0,o-(r+2)))
v[e+r*t]=n
e+=_
if(0===i.range(4))r++
while(r<a){v[e+r*t]=n
r++}}doArm()
_=Xr[(c+2)%4]
doArm()
var d=ne.getVerticalSliceMapData(e.origin).h
te(e.pos_world,e.origin[0]-l,e.origin[1]-l,d)
return s}var Qr=[1,1+Kr,Kr,Kr-1,-1,-Kr-1,-Kr,1-Kr]
function genCactus2(e){var r=ne.getVerticalSliceMapData(e.origin)
if(r.h<r.water_level)return ie(A)
var a=Kr
var l=a*a
var f=oe(e.seed)
var u=jr[f.range(jr.length)]
var c=4+f.range(2)
var t=ie(Zr)
t.alloc(true)
var _=t.data
var i=(a-1)/2
var d=i+i*a
for(var n=0;n<c;++n)_[d+n*l]=u
var h=[false,false,false,false,false,false,false,false]
function complexArm(e){h[2*e]=h[(2*e+1)%8]=h[(2*e+7)%8]=true
var r=Xr[e]
var a=c-1-f.range(2)
var t=d+r
_[t+a*l]=u
var i=f.range(2)
h[(2*e+(i?2:6))%8]=true
var n=Xr[(e+(i?1:3))%4]
var o=c+2+f.range(4)
for(var s=a+1;s<o;++s)_[t+n+s*l]=u
_[(t+=r)+a*l]=u
n=Xr[(e+(i?3:1))%4]
o=c+2+f.range(4)
for(var v=a+1;v<o;++v)_[t+n+v*l]=u}var o=f.range(4)
complexArm(o)
if(!f.range(4))complexArm(o+2)
for(var s=0;s<4;++s){var v=f.range(8)
if(h[v])continue
h[v]=h[(v+1)%8]=h[(v+7)%8]=true
var p=Qr[v]
var E=c-f.range(2)
var g=d+p
var m=c+2+f.range(4)
for(;E<m;++E)_[g+E*l]=u}var T=ne.getVerticalSliceMapData(e.origin).h
te(e.pos_world,e.origin[0]-i,e.origin[1]-i,T)
return t}var Jr=[n(0,-1),n(-1,0),n(1,0),n(0,1)]
var $r=5
var ea=$r+2
var ra=ee(3,3,ea)
function genSpring3x3(e){var r
var a=1
var t
do{var i=0
r=[]
for(var n=0;n<Jr.length;++n){Br[0]=e.origin[0]+1+Jr[n][0]*a
Br[1]=e.origin[1]+1+Jr[n][1]*a
var o=ne.getVerticalSliceMapData(Br)
var s=o.h<o.water_level
r.push(s)
if(s)++i}if(!i){if(!t)return ie(A)
r=t
break}else if(i<3)break;++a
t=r}while(true)
O(Br,e.origin,A)
var v=ne.getVerticalSliceMapData(Br).water_level-$r+1
var l=ie(ra)
l.alloc(true)
var f=l.data
var u=l.liquid
var c=oe(e.seed)
for(var _=0;_<$r;++_){var d=3*_*3
f[d+0]=c.range(3)?Se:0
f[d+1]=Se
f[d+2]=c.range(3)?Se:0
f[d+3]=Se
f[d+4]=ve
u[d+4]=De
f[d+5]=Se
f[d+6]=c.range(3)?Se:0
f[d+7]=Se
f[d+8]=c.range(3)?Se:0}var h=3*$r*3
f[h+0]=c.range(3)?Se:0
f[h+1]=r[0]?ve:Se
u[h+1]=r[0]?De:0
f[h+2]=c.range(3)?Se:0
f[h+3]=r[1]?ve:Se
u[h+3]=r[1]?De:0
f[h+4]=ve
u[h+4]=De
f[h+5]=r[2]?ve:Se
u[h+5]=r[2]?De:0
f[h+6]=c.range(3)?Se:0
f[h+7]=r[3]?ve:Se
u[h+7]=r[3]?De:0
f[h+8]=c.range(3)?Se:0
f[(h+=9)+4]=Se
te(e.pos_world,e.origin[0],e.origin[1],v)
return l}t.FOREST_MEDIUM={exclusion:ee(a,a,ze),bounds:[ee(-W,-W,F),ee(a+W,a+W,L)],gen:genForestMedium,priority:He}
var aa=1
var ta=x
var ia=be((k-aa)/2)
t.PITFALL={exclusion:ee(aa,aa,ta),bounds:[ee(-ia,-ia,F-x),ee(k-ia,k-ia,x)],factory:C}
var na=be(E/2)
var oa=p
var sa=be((E-na)/2)
var va=t.CORAL_CAVE={exclusion:ee(na,na,oa),bounds:[ee(-sa,-sa,F-p),ee(E-sa,E-sa,p)],factory:g}
var la={exclusion:ee(0,0,0),bounds:[ee(0,0,F),ee(Qe+2*Je,Qe+2*Je,er)],gen:wr,priority:We}
var fa={exclusion:ee(0,0,0),bounds:[ee(0,0,F),ee(rr,rr,rr)],gen:Nr,priority:He}
t.SNOW_PINE_FOREST={exclusion:ee(a,a,ze),bounds:[ee(-W,-W,F),ee(a+W,a+W,L)],gen:genSnowPineForest,priority:He}
var ua=t.MEGA_TREE={exclusion:ee(Ye,Ye,ze),bounds:[ee(-Ke,-Ke,F),ee(Ke+Ye,Ke+Ye,Ze)],gen:genMegaTree,priority:Ve,unblockable:true}
t.BOULDER={exclusion:ee(tr+1,tr+1,1),bounds:[ee(0,0,F),ee(tr+1,tr+1,ar)],gen:genBoulders,priority:He}
t.STUMP={exclusion:ee(ir,ir,1),bounds:[ee(0,0,F),ee(ir,ir,Mr)],gen:genStumps,priority:He}
t.ROCK={exclusion:ee(nr+1,nr+1,1),bounds:[ee(0,0,F),ee(nr+1,nr+1,kr)],gen:genRockOnly,priority:He}
t.SANDCASTLE={exclusion:T(or+1,or+1,kr),bounds:[T(0,0,F),T(or+1,or+1,kr)],gen:genSandCastleOnly,priority:Ve}
t.CACTUS1={exclusion:ee(1,1,1),bounds:[ee(-3,-3,F),ee(-3+Kr,-3+Kr,Yr)],gen:genCactus1,priority:He}
t.CACTUS2={exclusion:ee(1,1,1),bounds:[ee(-3,-3,F),ee(-3+Kr,-3+Kr,Yr)],gen:genCactus2,priority:He}
t.MARKER={exclusion:ee(1,1,1),bounds:[ee(-1,0,F),ee(2,1,5)],gen:genMarker,priority:Ve}
var ca=t.SPRING_3x3={exclusion:ee(3,3,1),bounds:[ee(0,0,F),ee(3,3,ea)],gen:genSpring3x3,priority:Ve}
function providerSpring(e){w(null!==e.hydro_source_vsid)
var r=B(e.hydro_source_vsid)
ne.initPhase40(r)
w(isFinite(r.hydro_jitter_x))
w(isFinite(r.hydro_jitter_y))
var a=r.pos_world[0]+c/2+r.hydro_jitter_x
var t=r.pos_world[1]+c/2+r.hydro_jitter_y
return[{pos:ee(a-1,t-1,0),type:ca}]}function providerMegaTree(e){var r=Ge(e.pos_world[0])
var a=Ge(e.pos_world[1])
return[{pos:ee(r-W,a-W,0),type:ua}]}function providerFloatyRocks(e){var r=[]
var a=[]
var t=oe(e.seed)
var i=0
var n=Ge(e.pos_world[0])
var o=Ge(e.pos_world[1])
var s=2+t.range(4)
for(var v=0;v<s;v++){i=20+t.range(50)
var l=t.range(50)
var f=ee(n+(t.range(60)-30),o+(t.range(60)-30),l)
a.push(f)
r.push({pos:f,type:la,provider_data:{radius:i,height:l}})}for(var u=0;u<3*s;u++){var c=t.range(s)
var _=a[c]
var d=a[c+1===a.length?c-1:c+1]
r.push({pos:_,type:fa,provider_data:{start_pos:_,end_pos:d}})}return r}function providerCoralCave(e){var r=Ge(e.pos_world[0]-E/2)
var a=Ge(e.pos_world[1]-E/2)
var t=[]
t.push({pos:ee(r,a,0),type:va,provider_data:{hexome:e}})
return t}var _a={}
function genEntitySpawn(e){var r=f[e.provider_data.ent_type]
w(r)
var a=ne.getVerticalSliceMapData(e.origin).h+1
var t=_a[r]
if(!t){_a[r]=t=ie(ee(1,1,1))
t.props=t.props||[]
t.props.push({pos:[0,0,0],id:_,size:Q,attr3:r})}te(e.pos_world,e.origin[0],e.origin[1],a)
return t}var da=t.ENTITY_SPAWN={exclusion:ee(1,1,1),bounds:[ee(0,0,F),ee(1,1,1)],gen:genEntitySpawn,priority:Ve}
function providerHillsLlamoo(e){var r=oe(e.seed)
var a=Ge(e.pos_world[0])
var t=Ge(e.pos_world[1])
var i=[]
var n=2+r.range(3)
var o=r.range(20)
var s=[]
while(s.length<n){var v=[-2+r.range(4),-2+r.range(4)]
var l=false
for(var f=0;f<s.length;++f)if(u(s[f],v))l=true
if(!l){s.push(v)
i.push({pos:T(a+16*v[0]+r.range(16),t+16*v[1]+r.range(16),0),type:da,provider_data:{ent_type:"llamoo"}})}}if(0===o)i=i.concat(G.providerRuinedFences(e))
return i}(function(){for(var e in t){var r=t[e]
if(r.gen){w.equal(r.exclusion.length,3)
w.equal(r.bounds[0].length,3)
w.equal(r.bounds[1].length,3)
w.equal(typeof r.priority,"number")
r.name=e}}for(var a in G){w(!t[a])
t[a]=G[a]}})()},{"../common/entity_worlds_common":45,"../common/globals":46,"../common/ids":47,"../common/voxel_data_common":50,"../glov/common/rand_alea":64,"../glov/common/rand_fast":65,"../glov/common/util":66,"../glov/common/vmath":68,"./biome_detail_coral_cave":4,"./biome_detail_pitfall":5,"./detail_gen_base":13,"./detail_generators":15,"./proc_gen":29,"./proc_gen_biomes":30,"./proc_gen_constants":31,"./rand_seed":36,"./saplings_shared":37,"./tiles":41,assert:void 0,"open-simplex-noise":void 0}],7:[function(e,r,a){"use strict"
a.TYPE_NON_INTERP=a.TYPE_IDS=a.TYPE_ARR=a.BIOME_PARAM_TYPE=a.BIOME_BY_ID=a.BIOMES=void 0
a.setupFlat=setupFlat
var o=e("assert")
var s=e("../glov/common/util").arrayToSet
var t=e("../common/globals").SAFE_DIST_Z
var i=e("../common/ids")
var n=i.ITEM_ALGAE
var v=i.ITEM_ANEMONE
var l=i.ITEM_BERRY_BUSH_BLUE
var f=i.ITEM_BERRY_BUSH_RED
var u=i.ITEM_BERRY_BUSH_YELLOW
var c=i.ITEM_CACTINY
var _=i.ITEM_CACTORB
var d=i.ITEM_CORAL_TUBES
var h=i.ITEM_DISC_CORAL
var p=i.ITEM_PLANT
var E=i.ITEM_SEASHELL
var g=i.ITEM_SEEDS_CORAL_MUSHROOM
var m=i.ITEM_SPICE_PLANT
var T=i.ITEM_STARFISH
var A=i.ITEM_WILD_CROP
var S=e("../common/materials_common").Mat
var I=e("../common/waygate_common")
var R=I.FLAT_SEED_EMPTY
var O=I.FLAT_SEED_GRASS_ON_STONE
var D=I.FLAT_SEED_WATER
var L=e("./flora_constants")
var y=L.ALL_FLOWERS
var w=L.BLUE_FLOWERS
var N=L.RED_FLOWERS
var M=L.WHITE_FLOWERS
var b=L.WILD_CARROT
var P=L.WILD_CORN
var C=L.WILD_PUMPKIN
var x=L.WILD_SUGAR_CANE
var k=L.WILD_TOMATO
var F=L.WILD_WHEAT
var G=L.YELLOW_FLOWERS
var U=e("./proc_gen_constants")
var B=U.PROP_1x1x1
var H=U.PROP_1x1x2
var W=U.PROP_1x1x4
var V=U.PROP_2x2x1
var q=U.PROP_2x2x2
var z=U.PROP_4x4x1
var Y=e("./tiles")
var K=Y.TILE_COAL
var j=Y.TILE_CORAL1
var X=Y.TILE_CORAL2
var Z=Y.TILE_DIRT
var Q=Y.TILE_GRASS
var J=Y.TILE_SAND
var $=Y.TILE_SNOW
var ee=Y.TILE_STONE
var re=Y.TILE_STONE_DARK
var ae=Y.TILE_STONE_LIGHT
var te=Y.TILE_STONE_RED
function avgTint(e){var r=[]
for(var a=0;a<3;++a){var t=e[a]
if(t.length)t=(t[0]+t[1])/2
r.push(t)}return r}var ie=[[75,125,.005,0],.65,.8]
var ne=[[70,110,.01,0],[.6,.9,.005,0],.9]
var oe=[[100,130,.005,0],.7,[.9,.5,.005,0,0]]
var se=oe
var ve=se
var le=[[60,155,.005,0],.55,.6]
var fe=avgTint(ie)
var ue=[[120,145,.005,0],.65,.9]
var ce=[[120,145,.005,0],.65,.9]
var _e=[[55,70,.005,0],.65,.9]
var de=[[55,70,.005,0],.65,.9]
var he=[[70,110,.01,0],[.5,.7,.005,0],.9]
var pe=[[70,110,.01,0],[.4,.55,.005,0],.9]
var Ee=a.TYPE_IDS={FLAT:1,HILLS:2,HILLS_FOREST:3,TUNDRA:4,PLAINS:5,PLAINS_BLUE:6,PLAINS_RED:7,PLAINS_FOREST:8,DENSE_FOREST:9,DESERT:10,OCEAN:11,MOUNTAINS:12,CLIFFS:13,PLAINS_SPRING:14,HILLS_SPRING:15,MOUNTAINS_SPRING:16,FOREST_MEGA_TREE:17,SNOW_PINE_MOUNTAINS:18,FOREST_RUIN:19,RIVER_DELTA:20,SHALLOWS_SPIKY:21,PLAINS_FOREST_SPIKY:22,PLAINS_YELLOW:23,PLAINS_RED_V2:24,PLAINS_BLUE_V2:25,PLAINS_WITH_BERRIES:26,PLAINS_BLUE_V3:27,MOUNTAINS_FLOATY_ROCKS:28,DESERT_V2:29,DENSE_FOREST_LEAVES:30,CORAL_REEF_RIDGES:31,CORAL_REEF_MASS:32,CORAL_REEF_CAVES:33,HILLS_LLAMOO:34}
var ge=a.BIOMES={BASE:{name:"BASE",surface:Q,surface_depth:[1],ground:Z,ground_depth:[10,20],noise_periods:[],noise_weights:[],height_func:null,blend:[.5,.5],details:[],plants:[],min_erosion:0,spawn_weight:0,debug_color_hsv:[[0,360],1,1],tint_grass_hsv:ie},FLAT:{name:"Flat",surface:ee,surface_depth:[Infinity],ground:ee,ground_depth:[0,0],details:[],plants:[],spawn_weight:1,debug_color_hsv:[0,0,[0,1]],tint_grass_hsv:fe},HILLS:{name:"Hills",noise_periods:[.005,.025],noise_weights:[32,4],height_func:"genericHeight",details:[{type_name:"BOULDER",min:-10,max:1,freq:.005,chance:.02,offs:10}],plants:[{id:p,size:B,over:Q,min:-2,max:6,freq:.005,chance:1,offs:100,attr3_list:y},{id:A,over:Q,min:-2,max:2,freq:.007,chance:.3,offs:450,attr3_list:[P]}],spawn_weight:0,debug_color_hsv:[[100,140],.75,1],tint_grass_hsv:ne},HILLS_FOREST:{name:"ForestedHills",inherit:"HILLS",debug_color_hsv:[[100,140],.75,.5],details:[{type_name:"BOULDER",min:-10,max:1,freq:.005,chance:.2,offs:10},{type_name:"FOREST_MEDIUM",min:0,max:4,freq:.005,chance:.66,offs:0}],plants:[{id:p,size:B,over:Q,min:-2,max:1,freq:.005,chance:1,offs:100,attr3_list:y},{id:A,over:Q,min:-2,max:1,freq:.005,chance:.2,offs:270,attr3_list:[C]},{id:m,over:Q,min:-2,max:1,freq:.005,chance:.5,offs:200,attr3_list:[S.HOT]},{id:A,over:Q,min:-2,max:2,freq:.005,chance:.2,offs:150,attr3_list:[x]}],spawn_weight:.5,tint_grass_hsv:oe,tint_lod_hsv:se},HILLS_LLAMOO:{name:"HillsLlamoo",inherit:"HILLS",spawn_weight:1,debug_color_hsv:[[320,360],.5,1],tint_grass_hsv:he,tint_lod_hsv:pe,detail_provider:"providerHillsLlamoo",fallback_biome:"HILLS",plants:[{id:p,size:B,over:Q,min:-4,max:12,freq:.01,chance:1,offs:100,attr3_list:M.key},{id:A,over:Q,min:-2,max:2,freq:.007,chance:.1,offs:450,attr3_list:[F]}]},TUNDRA:{name:"Tundra",surface:$,surface_depth:[3],noise_periods:[1/80],noise_weights:[4],height_func:"genericHeight",details:[],plants:[],debug_color_hsv:[[195,285],.125,2]},PLAINS:{name:"Plains",noise_periods:[.025],noise_weights:[2],height_func:"genericHeight",details:[{type_name:"BOULDER",min:-10,max:1,freq:.005,chance:.2,offs:10},{type_name:"FOREST_MEDIUM",min:-16,max:4,freq:.004,chance:.125,offs:0}],plants:[{id:p,size:B,over:Q,min:-2,max:6,freq:.005,chance:1,offs:100,attr3_list:y},{id:A,over:Q,min:-2,max:2,freq:.007,chance:.2,offs:150,attr3_list:[F]}],spawn_weight:1,debug_color_hsv:[[40,80],.75,1]},PLAINS_WITH_BERRIES:{inherit:"PLAINS",spawn_weight:.2,plants:[{id:p,size:B,over:Q,min:-2,max:6,freq:.005,chance:1,offs:100,attr3_list:y},{id:A,over:Q,min:-2,max:2,freq:.007,chance:.2,offs:150,attr3_list:[F]},{id:f,over:Q,size:V,min:-30,max:10,freq:.003,chance:.03,offs:100},{id:u,over:Q,size:q,min:-30,max:10,freq:.003,chance:.03,offs:100},{id:l,over:Q,size:V,min:-30,max:10,freq:.003,chance:.03,offs:100}]},PLAINS_BLUE:{name:"Blue Flower Plains",inherit:"PLAINS",spawn_weight:.2,debug_color_hsv:[[150,190],.75,1],plants:[{id:p,over:Q,min:-30,max:25,freq:.003,chance:1,offs:100,attr3_list:w.weighted}],tint_grass_hsv:ue,tint_lod_hsv:ce},PLAINS_BLUE_V2:{inherit:"PLAINS_BLUE",plants:[{id:p,over:Q,min:-30,max:25,freq:.003,chance:1,offs:100,attr3_list:w.weighted},{id:l,over:Q,size:V,min:-30,max:25,freq:.003,chance:.2,offs:100}]},PLAINS_BLUE_V3:{inherit:"PLAINS_BLUE",plants:[{id:p,over:Q,min:-30,max:27,freq:.003,chance:1,offs:100,attr3_list:w.weighted},{id:l,over:Q,size:V,min:-30,max:10,freq:.003,chance:.2,offs:100}]},PLAINS_RED:{name:"Red Flower Plains",inherit:"PLAINS",spawn_weight:.2,tint_grass_hsv:_e,tint_lod_hsv:de,debug_color_hsv:[[0,40],.75,1],plants:[{id:p,over:Q,min:-30,max:30,freq:.003,chance:1,offs:100,attr3_list:N.key}]},PLAINS_RED_V2:{inherit:"PLAINS_RED",plants:[{id:p,over:Q,min:-30,max:30,freq:.003,chance:1,offs:100,attr3_list:N.key},{id:f,over:Q,size:V,min:-30,max:10,freq:.003,chance:.2,offs:100}]},PLAINS_YELLOW:{name:"Yellow Flower Plains",inherit:"PLAINS",spawn_weight:.2,debug_color_hsv:[[45,60],.75,1],plants:[{id:p,over:Q,min:-30,max:25,freq:.003,chance:1,offs:100,attr3_list:G.key},{id:u,over:Q,size:q,min:-30,max:10,freq:.003,chance:.2,offs:100}],tint_grass_hsv:_e,tint_lod_hsv:de},PLAINS_FOREST:{name:"ForestedPlains",inherit:"PLAINS",spawn_weight:1,debug_color_hsv:[[40,80],.75,.5],details:[{type_name:"BOULDER",min:-10,max:1,freq:.005,chance:.2,offs:10},{type_name:"FOREST_MEDIUM",min:-1,max:4,freq:.005,chance:.66,offs:0}],plants:[{id:p,size:B,over:Q,min:-2,max:1,freq:.005,chance:1,offs:100,attr3_list:y},{id:A,over:Q,min:-2,max:1,freq:.005,chance:.2,offs:100,attr3_list:[C]},{id:m,over:Q,min:-2,max:1,freq:.005,chance:.5,offs:100,attr3_list:[S.HOT]}],tint_grass_hsv:oe,tint_lod_hsv:se},PLAINS_FOREST_SPIKY:{name:"ForestedPlainsSpiky",inherit:"PLAINS_FOREST",height_func:"spikyHeight",local_func:"shallowsSpikyReef",spawn_weight:.1,debug_color_hsv:[[270,300],.48,.91],ground_depth:[0,0],surface_depth:[1],plants:[{id:A,over:Q,min:-2,max:2,freq:.005,chance:1,offs:100,attr3_list:[b]}]},DENSE_FOREST:{name:"DenseForest",inherit:"PLAINS",noise_periods:[.005,.025],noise_weights:[16,3],spawn_weight:.5,debug_color_hsv:[[0,40],.75,.5],details:[{type_name:"BOULDER",min:-10,max:1,freq:.005,chance:.2,offs:10},{type_name:"FOREST_MEDIUM",min:1,max:4,freq:.005,chance:.75,offs:0}],plants:[{id:p,over:Q,min:-2,max:10,freq:.005,chance:1,offs:100,attr3_list:y},{id:m,over:Q,min:-2,max:1,freq:.005,chance:.5,offs:200,attr3_list:[S.HOT]},{id:A,over:Q,min:-2,max:2,freq:.005,chance:.2,offs:150,attr3_list:[x]}],tint_grass_hsv:oe,tint_lod_hsv:ve},DENSE_FOREST_LEAVES:{name:"DenseForestLeaves",inherit:"DENSE_FOREST",details:[{type_name:"BOULDER",min:-10,max:1,freq:.005,chance:.2,offs:150},{type_name:"FOREST_MEDIUM",min:1,max:4,freq:.005,chance:.75,offs:0},{type_name:"PITFALL",min:1,max:3,freq:.005,chance:.25,offs:0}]},FOREST_RUIN:{name:"ForestRuin",inherit:"DENSE_FOREST",spawn_weight:0,debug_color_hsv:[[0,10],1,.75],details:[{type_name:"FOREST_MEDIUM",min:2,max:6,freq:.005,chance:.75,offs:0}],detail_provider:"providerForestedRuin"},DESERT:{name:"Desert",surface:J,surface_depth:[9],noise_periods:[.005,.025],noise_weights:[10,6],height_func:"genericHeight",details:[],plants:[{id:m,over:J,min:-2,max:1,freq:.005,chance:1,offs:100,attr3_list:[S.SAVORY]}],debug_color_hsv:[[40,80],.25,1],spawn_weight:-1},DESERT_V2:{inherit:"DESERT",plants:[{id:m,over:J,min:-12,max:3,freq:.005,chance:1,offs:100,attr3_list:[S.SAVORY]},{id:c,over:J,size:H,attr1_list:[S.LIZARDITE_CACTINY],min:-15,max:10,freq:.0052,chance:.65,offs:200},{id:c,over:J,size:H,attr1_list:[S.AMETHYST_CACTINY],min:-100,max:10,freq:.0019,chance:.5,offs:1e3},{id:_,over:J,size:q,attr1_list:[S.RUBY_CACTORB],min:0,max:1,freq:1.1,chance:.1,offs:200},{id:_,over:J,size:q,attr1_list:[S.KYANITE_CACTORB],min:-100,max:10,freq:.0015,chance:1,offs:250}],details:[{type_name:"CACTUS1",min:-6,max:4,freq:.0023,chance:.2,offs:0},{type_name:"CACTUS2",min:-6,max:4,freq:.0027,chance:.25,offs:200}]},OCEAN:{name:"Ocean",surface:J,surface_depth:[3],noise_periods:[.005,.025],noise_weights:[-6,-2],height_func:"genericHeight",details:[],plants:[],spawn_weight:-100,debug_color_hsv:[[195,205],.75,1]},CORAL_REEF_RIDGES:{name:"Coral reef ridges",surface:J,inherit:"OCEAN",height_func:"reefHeight",local_func:"corallyReef",ground:j,ground_depth:[5,10],details:[{type_name:"SANDCASTLE",min:-15,max:1,freq:.009,chance:.75,offs:0}],plants:[{id:E,over:J,min:-2,max:2,freq:.5,chance:.5,offs:100,attr3_list:[1,2],underwater_only:true},{id:E,over:J,min:-5,max:1,freq:.3,chance:.5,offs:230,attr3_list:[3,4,5,6,7,8],underwater_only:true},{id:E,over:J,min:-11,max:1,freq:.1,chance:.5,offs:235,attr3_list:[9],underwater_only:true},{id:T,over:[J,j],min:-5,max:1,freq:.3,chance:1,offs:220,attr3_list:[2],underwater_only:true},{id:h,over:[J,j],min:-2,max:2,freq:.5,chance:1,offs:140,attr3_list:[1],underwater_only:true,size:z},{id:h,over:[J,j],min:-2,max:1,freq:2,chance:1,offs:340,attr3_list:[2,4],underwater_only:true,size:z},{id:n,over:[J,j],min:-2,max:6,freq:1,chance:1,offs:150,attr1_list:[S.MINT_ALGAE],underwater_only:true,size:W},{id:n,over:[J,j],min:-2,max:6,freq:1,chance:1,offs:250,attr1_list:[S.JADE_ALGAE],underwater_only:true,size:W},{id:n,over:[J,j],min:-2,max:2,freq:1,chance:1,offs:350,attr1_list:[S.BUBBLEGUM_ALGAE,S.INDIGO_ALGAE,S.ULTRAMARINE_ALGAE],underwater_only:true,size:W},{id:g,over:[J,j],min:-2,max:5,freq:1,chance:.5,offs:360,underwater_only:true}],debug_color_hsv:[[300,320],.75,.5]},CORAL_REEF_MASS:{name:"Coral reef mass",surface:J,surface_depth:[4,3],inherit:"OCEAN",height_func:"reefMassHeight",local_func:"reefMassLocal",ground:X,ground_depth:[1,10],details:[{type_name:"SANDCASTLE",min:-20,max:1,freq:.005,chance:.125,offs:0}],plants:[{id:E,over:J,min:-2,max:2,freq:.5,chance:.5,offs:100,attr3_list:[1,2],underwater_only:true},{id:E,over:J,min:-5,max:1,freq:.3,chance:.5,offs:230,attr3_list:[3,4,5,6,7,8],underwater_only:true},{id:E,over:J,min:-11,max:1,freq:.1,chance:.5,offs:235,attr3_list:[9],underwater_only:true},{id:T,over:J,min:-2,max:3,freq:1.2,chance:1,offs:120,attr3_list:[1],underwater_only:true},{id:T,over:J,min:-11,max:1,freq:.1,chance:1,offs:320,attr3_list:[3],underwater_only:true},{id:v,over:[J,j],min:-2,max:4,freq:.5,chance:1,offs:130,attr3_list:[1],underwater_only:true,size:q},{id:v,over:[J,j],min:-5,max:2,freq:1.2,chance:1,offs:230,attr3_list:[2],underwater_only:true,size:q},{id:v,over:[J,j],min:-11,max:1,freq:.1,chance:1,offs:330,attr3_list:[3],underwater_only:true,size:q},{id:h,over:[J,j],min:-2,max:2,freq:.5,chance:1,offs:140,attr3_list:[1],underwater_only:true,size:z},{id:h,over:[J,j],min:-2,max:1,freq:2,chance:1,offs:340,attr3_list:[3,5],underwater_only:true,size:z},{id:d,over:[J,j],min:-2,max:1,freq:1,chance:1,offs:160,attr3_list:[1],underwater_only:true,size:q},{id:d,over:[J,j],min:-10,max:1,freq:.001,chance:.5,offs:260,attr3_list:[2],underwater_only:true,size:q},{id:g,over:[J,j],min:-2,max:5,freq:1,chance:.1,offs:360,underwater_only:true}],debug_color_hsv:[[300,320],.75,1]},CORAL_REEF_CAVES:{name:"Coral reef caves",inherit:"OCEAN",detail_provider:"providerCoralCave",plants:[{id:d,over:[J,X],min:-1,max:2,freq:1,chance:1,offs:160,attr3_list:[1],underwater_only:true,size:q},{id:d,over:[J,X],min:-10,max:1,freq:.001,chance:.5,offs:260,attr3_list:[2],underwater_only:true,size:q},{id:E,over:J,min:-1,max:8,freq:.5,chance:.5,offs:100,attr3_list:[1,2],underwater_only:true},{id:E,over:J,min:-2,max:4,freq:.3,chance:.5,offs:230,attr3_list:[3,4,5,6,7,8],underwater_only:true},{id:E,over:J,min:-11,max:1,freq:.1,chance:.5,offs:235,attr3_list:[9],underwater_only:true},{id:h,over:[J,X],min:-2,max:2,freq:2,chance:1,offs:340,attr3_list:[2,5],underwater_only:true,size:z},{id:n,over:[J,X],min:-2,max:12,freq:1,chance:1,offs:150,attr1_list:[S.MINT_ALGAE],underwater_only:true,size:W},{id:n,over:[J,X],min:-2,max:8,freq:1,chance:1,offs:250,attr1_list:[S.JADE_ALGAE],underwater_only:true,size:W},{id:n,over:[J,X],min:-2,max:6,freq:1,chance:1,offs:350,attr1_list:[S.BUBBLEGUM_ALGAE,S.INDIGO_ALGAE,S.ULTRAMARINE_ALGAE],underwater_only:true,size:W}],debug_color_hsv:[[220,240],.75,.5]},MOUNTAINS:{name:"Mountains",surface:Z,surface_depth:[0],ground_depth:[-100,0],height_func:"mountainsHeight",local_func:"grassyMountain",blend:[0,0],plants:[{id:m,over:Q,min:-2,max:2,freq:.005,chance:1,offs:100,attr3_list:[S.PUNGENT]},{id:A,over:Q,min:-2,max:2,freq:.003,chance:1,offs:230,attr3_list:[k]}],spawn_weight:-1,debug_color_hsv:[[0,360],.125,.75],min_erosion:7,tint_grass_hsv:le},MOUNTAINS_FLOATY_ROCKS:{name:"Mountains Floaty Rocks",inherit:"MOUNTAINS",detail_provider:"providerFloatyRocks",debug_color_hsv:[270,1,.8]},RIVER_DELTA:{name:"RiverDelta",inherit:"OCEAN",height_func:"riverDeltaHeight",debug_color_hsv:[[195,285],.25,.5]},SHALLOWS_SPIKY:{name:"shallows_spiky",inherit:"OCEAN",ground_depth:[0,0],surface_depth:[0],debug_color_hsv:[[270,300],.48,[.2,.3]],height_func:"shallowsSpikyHeight",local_func:"shallowsSpikyReef"},CLIFFS:{name:"Cliffs",surface:re,surface_depth:[3],ground_depth:[-100,0],height_func:"cliffsHeight",blend:[0,0],details:[],plants:[],spawn_weight:-1,debug_color_hsv:[[0,360],.125,.25],min_erosion:7,tint_grass_hsv:le},HILLS_SPRING:{name:"HillsSpring",inherit:"HILLS",detail_provider:"providerSpring"},PLAINS_SPRING:{name:"PlainsSpring",inherit:"PLAINS",detail_provider:"providerSpring"},MOUNTAINS_SPRING:{name:"MountainsSpring",inherit:"MOUNTAINS",detail_provider:"providerSpring"},FOREST_MEGA_TREE:{name:"MegaTree",inherit:"DENSE_FOREST",detail_provider:"providerMegaTree",spawn_weight:.2,plants:[{id:p,over:Q,min:-2,max:6,freq:.03,chance:1,offs:100,attr3_list:y}],debug_color_hsv:[300,1,1]},SNOW_PINE_MOUNTAINS:{name:"SnowPineMountain",inherit:"MOUNTAINS",details:[{type_name:"SNOW_PINE_FOREST",min:1,max:4,freq:.005,chance:.75,offs:0}]}}
a.BIOME_BY_ID=function(){var e=[]
for(var r in ge)if("BASE"!==r){var a=Ee[r]
o(a)
e[ge[r].id=a]=ge[r]}return e}()
var me=a.TYPE_ARR=1
var Te=a.TYPE_NON_INTERP=2;(a.BIOME_PARAM_TYPE=function(){var e={}
var r=ge.BASE
for(var a in r){var t=r[a]
o(t||0===t||null===t)
e[a]=t&&t.length?me:Te}return e}()).debug_color=me
function doInherit(e,r){if(r){var a=ge[r]
o(a)
o(!a.inherit)
for(var t in a)if(void 0===e[t])e[t]=a[t]}}(function(){for(var e in ge){var r=ge[e]
var a=r.inherit
if("BASE"!==e&&void 0===a)a="BASE"
doInherit(ge[e],a)
o.equal(ge[e].ground_depth.length,2)
delete r.inherit
if(r.plants)for(var t=0;t<r.plants.length;++t){var i=r.plants[t]
var n=i.over
if("object"!==typeof n||Array.isArray(n)){o(n)
if(!Array.isArray(n))n=[n]
i.over=s(n)}}}})()
var Ae=[Q,ee,$,J,re,ae,te,K,j,X]
function setupFlat(e){var r=ge.FLAT
r.fixed_elev=-1
switch(e){case D:r.surface=J
r.surface_depth=[1]
r.ground=Z
r.ground_depth=[15,15]
r.fixed_elev=-16
break
case O:r.surface=Q
r.surface_depth=[1]
r.ground=Z
r.ground_depth=[15,15]
break
case R:r.surface=re
r.surface_depth=[Infinity]
r.ground=re
r.ground_depth=[0,0]
r.fixed_elev=2*-t
break
default:var a=e
if(-1===Ae.indexOf(e))a=ee
r.surface=a
r.surface_depth=[Infinity]
r.ground=a
r.ground_depth=[0,0]}}},{"../common/globals":46,"../common/ids":47,"../common/materials_common":48,"../common/waygate_common":51,"../glov/common/util":66,"./flora_constants":16,"./proc_gen_constants":31,"./tiles":41,assert:void 0}],8:[function(e,r,a){"use strict"
a.caveGenBoring=caveGenBoring
a.caveGenMaze=caveGenMaze
a.caveGenSphere=caveGenSphere
a.oreVeinGen=oreVeinGen
var S=e("assert")
var t=e("../glov/client/quat")
var A=t.qFromYPR
var I=t.qMult
var R=t.qTransformVec3
var i=t.quat
var n=e("../glov/common/rand_fast")
var o=n.randFastCreate
var X=n.randSimpleSpatial
var s=e("../glov/common/util")
var O=s.easeIn
var v=s.inherits
var j=s.lerp
var c=s.mod
var l=e("../glov/common/vmath")
var _=l.ivec3
var D=l.v3copy
var Z=l.v3distSq
var Q=l.v3iAdd
var L=l.v3iMax
var y=l.v3iMin
var w=l.v3iMul
var J=l.v3iNormalize
var $=l.v3scale
var N=l.v3set
var ee=l.v3sub
var M=l.vec2
var f=l.vec3
var u=l.vec4
var d=e("../common/globals")
var re=d.CHUNK_SIZE
var ae=d.CS2
var h=e("../common/ids")
var te=h.ITEM_CHEST_MEDIUM
var ie=h.ITEM_DOOR
var ne=h.ITEM_DOOR_DOUBLE
var oe=h.ITEM_INGOT
var se=h.ITEM_PLANT
var ve=h.ITEM_TORCH
var le=h.TYPE_ITEM
var fe=e("../common/materials_common").Mat
var p=e("./detail_gen_base")
var E=p.blocksAlways
var g=p.blocksNever
var ue=p.bounds_z
var b=p.DetailGenBase
var ce=p.maxSurfaceClear
var _e=p.step_pos
var de=p.surfaceCheckSetParams
var he=p.tryDeleteProp
var pe=p.tryPlaceProp
var m=e("./flora_constants")
var Ee=m.BROWN_MUSHROOMS
var ge=m.LUMINESCENT_MUSHROOMS
var me=m.RED_MUSHROOMS
var Te=e("./line2d").ptLineDistSqBBV
var T=e("./line3d")
var q=T.ptLineDist3DSqBBV
var Ae=T.ptLineNearestBBV
var z=T.v3distSqBV
var P=e("./maze_gen")
var Se=P.M_DOOR
var Ie=P.M_INTERIOR
var C=P.M_LEAF
var Re=P.M_TORCH
var Oe=P.M_TREASURE
var De=P.M_WALL
var x=P.mazeGen
var Le=e("./proc_gen_biomes").world_noise3D
var k=e("./proc_gen_constants")
var ye=k.PROP_1x1x1
var we=k.PROP_1x2x4
var Ne=k.PROP_1x4x4
var Me=k.PROP_2x1x4
var be=k.PROP_2x2x2
var Pe=k.PROP_4x1x4
var F=e("./proc_gen_details")
var G=F.f32Alloc
var U=F.MAX_DETAIL_REACH
var B=e("./tiles")
var Ce=B.TILE_BRICK_STONE
var xe=B.TILE_COAL
var Y=B.TILE_DIRT
var K=B.TILE_GRASS
var H=B.TILE_ORE_IN_STONE
var W=B.TILE_ORE_IN_STONE_DARK
var V=B.TILE_ORE_IN_STONE_LIGHT
var ke=B.TILE_ORE_IN_STONE_RED
var Fe=B.TILE_ORE_IN_VEINIUM
var Ge=B.TILE_PROP_BASE
var Ue=B.TILE_STONE
var Be=B.TILE_STONE_DARK
var He=B.TILE_STONE_LIGHT
var We=B.TILE_STONE_RED
var Ve=B.TILE_VEINIUM
var qe=B.TILE_WATER
var ze=Math.abs,Ye=Math.acos,Ke=Math.cos,je=Math.ceil,Xe=Math.floor,Ze=Math.max,Qe=Math.min,Je=Math.round,$e=Math.sin,er=Math.sqrt,rr=Math.PI
var ar=false
var tr=o()
function CaveGenSphere(e,r,a){b.call(this)
tr.reseed(e)
this.origin=r.slice(0)
var t=this.r=tr.floatBetween(5,16)
this.boundsAlloc(1)
this.boundsPush(this.bounds_idx,r[0]-t,r[1]-t,r[2]-t,r[0]+t,r[1]+t,r[2]+t)}v(CaveGenSphere,b)
CaveGenSphere.prototype.type="CaveGenSphere"
CaveGenSphere.prototype.priority=100
CaveGenSphere.prototype.blocksOther=E
var ir=[fe.WOOD,fe.LIGHT_WOOD,fe.DARK_WOOD,fe.RED_WOOD]
CaveGenSphere.prototype.genLocal=function(e){var r=e.vd,a=e.vs,t=e.non_spatial_rand
var i=r.data
if(!i)return
var n=a.map
var o=r.pos_world,s=r.props
var v=this.origin,l=this.r
var f=l*l
var u=a.owner_hexome.water_level
de(n,u,o[2])
var c=v[2]-Je(.25*l)
this.stepInit(o)
for(var _=0;_<re;++_){if(!this.stepY(_))continue
var d=n[_]
for(var h=0;h<re;++h){if(!this.stepX(h))continue
var p=_*re+h
var E=ce(d,h,_)
var g=Qe(re,E-o[2]+1)
var m=_e[0]===v[0]&&_e[1]===v[1]
for(var T=0;T<g;++T,p+=ae){var A=o[2]+T
_e[2]=A
if(!i[p])continue
if(Z(_e,v)>f)continue
var S=v[2]-_e[2]
var I=0
var R=null
if(m&&_e[2]===c&&_e[2]<E-10)R={id:ve,attr1:ir[t.range(ir.length)],size:ye}
else if(S>0){_e[2]-=S/2
if(Z(_e,v)>f)if(ze(_e[0]-v[0])+ze(_e[1]-v[1])<1.99&&A<v[2]-l+1)I=Fe
else if(m)I=t.random()>.8?Fe:Ve
else if(S<3||t.random()>.75)continue
else I=Y
else if(m&&_e[2]<c)I=t.random()>.8?Fe:Ve}var O=i[p]
if(O>=Ge)if(!he(r,O,h,_,T))continue
if(R){i[p]=Ge
if(!s)s=r.props={}
s[p]=R}else i[p]=I
r.full=false}}}}
function caveGenSphere(e,r,a){return new CaveGenSphere(e,r,a)}function randFloatExp(e,r){var a=tr.random()
return e+a*a*(r-e)}function randomQuatAngle(e){var r=tr.floatBetween(0,2*rr)
var a=Ye(tr.floatBetween(-1,1))
A(e,r,a,0)}var nr=f()
var or=f()
var sr=f()
var vr=i()
var lr=i()
var fr=f()
var ur=10
var cr=20
var _r=16
S(ur*cr+_r<U)
var dr=f()
var hr=6
function CaveGenBoring(e,r,a){b.call(this)
tr.reseed(e)
var t=tr.random()
var i=tr.random()
var n=0
if(t<.05)N(dr,.2,1,1)
else if(t<.1)N(dr,1,.2,1)
else if(t<.15)N(dr,1/3,1/3,1)
else if(t<.3)N(dr,1,1,.2)
else{N(dr,1,1,1)
if(i<.1)n=1}var o=randFloatExp(2,_r/2)
var s=randFloatExp(1,_r/2)
var v=tr.floatBetween(o,s)
var l=8+tr.range(ur+1-8)
randomQuatAngle(vr)
var f=tr.floatBetween(.75*cr,cr)
var u=tr.floatBetween(rr/4,rr/2)
var c=tr.floatBetween(0,1)
this.boundsAlloc(l)
var _=this.bounds_idx
var d=hr+4*(l+1)
var h=G(d),p=h[0],E=h[1]
this.f32buf=p
var g=E
this.header_idx=E
p[E++]=dr[0]
p[E++]=dr[1]
p[E++]=dr[2]
p[E++]=c
p[E++]=n
p[E++]=i
this.origin_idx=E
function addPoint(){p[E++]=sr[0]*dr[0]
p[E++]=sr[1]*dr[1]
p[E++]=sr[2]*dr[2]
p[E++]=v}var m=this
function addLeg(e){D(nr,sr)
D(or,sr)
N(fr,0,0,f)
R(fr,fr,vr)
w(fr,dr)
if(n)fr[2]=-ze(fr[2])
Q(sr,fr)
A(lr,tr.floatBetween(-u,u),tr.floatBetween(-u,u),0)
I(vr,vr,lr)
var r=v
v=tr.floatBetween(o,s)
r=Ze(r,v)+1
y(nr,sr)
L(or,sr)
_=m.boundsPush(_,nr[0]-r/dr[0],nr[1]-r/dr[1],nr[2]-r/dr[2],or[0]+r/dr[0],or[1]+r/dr[1],or[2]+r/dr[2])
addPoint()}D(sr,r)
addPoint()
for(var T=0;T<l;++T)addLeg(T)
S.equal(_,this.bounds_idx+6*this.bounds_len)
S.equal(E,g+d)}v(CaveGenBoring,b)
CaveGenBoring.prototype.type="CaveGenBoring"
CaveGenBoring.prototype.priority=100
CaveGenBoring.prototype.getDebugLines=function(){var e=this.origin_idx,r=this.f32buf,a=this.header_idx
var t=[]
for(var i=0;i<this.bounds_len;++i){var n=e+4*i
t.push([[r[n]/r[a],r[n+1]/r[a+1],r[n+2]/r[a+2]],[r[n+4]/r[a],r[n+5]/r[a+1],r[n+6]/r[a+2]]])}return t}
var pr=u()
var Er=u()
var gr=f()
CaveGenBoring.prototype.blocksOther=function(e,r,a,t){var i=e.blocked_r
var n=this.origin_idx,o=this.f32buf,s=this.header_idx
gr[0]=r[0]*o[s]
gr[1]=r[1]*o[s+1]
for(var v=0;v<this.bounds_len;++v)if(t&1<<v){var l=n+4*v
var f=(o[l+2]+o[l+6])/(2*o[s+2])
if(r[2]>f)gr[2]=r[2]
else if(r[2]+a<f)gr[2]=r[2]+a
else gr[2]=f
gr[2]*=o[s+2]
q(pr,o,l,l+4,gr)
var u=pr[1]
var c=j(pr[0],o[l+3],o[l+7])+.25
if(u<(c+=i)*c)return true}return false}
var mr=[]
mr[He]=V
mr[Ue]=H
mr[Be]=W
mr[We]=ke
var Tr=.5
var Ar=2.5
var Sr=.1
var Ir=.87
var Rr=.25
var Or=new Array(32)
var Dr=f()
var Lr=f()
CaveGenBoring.prototype.genLocal=function(e){var r=e.vd,a=e.vs,t=e.non_spatial_rand
var i=r.data
if(!i)return
var n=r.liquid
var o=a.map
var s=a.owner_hexome.water_level
var v=r.pos_world,l=r.props
var f=this.origin_idx,u=this.f32buf,c=this.header_idx
var _=u[c+3]
var d=u[c+4]
var h=u[c+5]
var p=!(Xe(1001*h)%4)
var E=!(Xe(10001*h)%3)
this.stepInit(v)
de(o,s,v[2])
for(var g=0;g<re;++g){if(!this.stepY(g))continue
Dr[1]=_e[1]*u[c+1]
var m=o[g]
for(var T=0;T<re;++T){var A=this.stepX(T)
if(!A)continue
Dr[0]=_e[0]*u[c]
for(var S=0;S<A;++S)Or[S]=f+4*ue[S]
var I=g*re+T
var R=ce(m,T,g)
var O=false
var D=Qe(re,R-v[2]+1)
var L=false
for(var y=0;y<D;++y,I+=ae){var w=v[2]+y
var N=false
var M=false
var b=false
var P=null
if(O&&i[I]>=Ge)N=true
else{_e[2]=w
O=false
for(var C=0;C<A;++C){var x=Or[C]
Dr[2]=w*u[c+2]
Ae(pr,u,x,x+4,Dr)
var k=Z(pr,Dr)
var F=Dr[2]-pr[2]
var G=k?F*F/k:1
if(F>0)G*=_
var U=(2*Le[0](Dr[0]*Tr,Dr[1]*Tr,.1*Dr[2])-1)*(1-G)*3
Dr[2]+=U
Ae(pr,u,x,x+4,Dr)
k=Z(pr,Dr)
var B=pr[3]
var H=j(B,u[x+3],u[x+7])
if(k<H*H){N=true
break}var W=er(k)
if(d)if(w<R-5&&F<0&&W<H+d+.5){Te(Er,u,x,x+4,Dr)
if(Er[1]<1.5)M=true}if(!M)if(W<H+Ar)if(Le[0](_e[0]*Sr,_e[1]*Sr,_e[2]*Sr)>Ir&&t.random()<Rr){ee(Lr,Dr,pr)
J(Lr)
$(Lr,Lr,H)
Q(Lr,pr)
Lr[0]/=u[c]
Lr[1]/=u[c+1]
Lr[2]=(Lr[2]-U)/u[c+2]
if(Z(Lr,_e)<Ar*Ar)b=true}}if(N&&p&&w<R-30&&!L&&i[I-ae]&&!M){L=true
var V=Le[0](.05*_e[0],.05*_e[1],.05*_e[2])
var q=t.range(100)
if(V>.5&&q>85)P={id:se,size:ye,attr3:Ee.key[t.range(Ee.key.length)]}
var z=500
if((V=Le[0](.05*_e[0]+z,.05*_e[1]+z,.05*_e[2]))>.7&&q>90)P={id:se,size:ye,attr3:me.key[t.range(me.key.length)]}
if(t.range(1e3)<1&&w<R-50)P={id:se,size:ye,attr3:ge.key[t.range(ge.key.length)]}}}if(M)if(!N)N=true
else M=false
if(N)b=false
if(!N&&!b)continue
var Y=i[I]
if(Y>=Ge)if(!he(r,Y,T,g,y))continue
if(M){if(!n){r.alloc(true)
n=r.liquid}r.liquid_stable=false
n[I]=qe}if(b){var K=mr[Y]
if(K)i[I]=E?xe:K}else if(P){if(!l)l=r.props={}
l[I]=P
i[I]=Ge
r.full=false}else if(N){i[I]=0
O=true
r.full=false}}}}}
function caveGenBoring(e,r,a){return new CaveGenBoring(e,r,a)}var yr=[[xe,null],[Fe,Ve],[Fe,Ve],[Fe,Ve]]
function OreVeinGen(e,r,a){b.call(this,e,r,a)
tr.reseed(e)
var t=yr[tr.range(yr.length)]
this.ore_type=t[0]
this.stone_type=ar?0:t[1]
this.surface_offs=randFloatExp(-.66,1)
this.ore_r=randFloatExp(1,1.5)
var i=this.vein_r=this.ore_r+tr.floatBetween(1,3)
var n=tr.floatBetween(30,80)
var o=5+Xe((n-30)/50*4)
var s=n/(this.num_legs=o)
var v=randFloatExp(rr/4,rr/2)
this.center_factor=this.ore_type===xe?1:.5
this.center_chance=this.ore_type===xe?.9:.6
var l=M(tr.floatBetween(0,2*rr),tr.floatBetween(0,2*rr))
var f=l.slice(0)
this.boundsAlloc(2*o+1)
var u=this.bounds_idx
var c=2*(o+1)*4
var _=G(c),d=_[0],h=_[1]
this.f32buf=d
var p=h
this.origin_idx=h
var E=je(this.ore_r+1)
u=this.boundsPush(u,r[0]-E,r[1]-E,r[2]-E,r[0]+E,r[1]+E,r[2]+E)
var g=1
function addPoint(){d[h++]=sr[0]
d[h++]=sr[1]
d[h++]=sr[2]
d[h++]=g}var m=this
function addLeg(e){D(nr,sr)
D(or,sr)
sr[0]+=$e(f[0])*s
sr[1]+=Ke(f[0])*s
sr[2]+=Ke(f[1])*s
f[0]+=tr.floatBetween(-v,v)
f[1]+=tr.floatBetween(-v,v)
y(nr,sr)
L(or,sr)
var r=g*i
u=m.boundsPush(u,nr[0]-r,nr[1]-r,nr[2]-r,or[0]+r,or[1]+r,or[2]+r)
g=O(1-(e+1)/o,2)
addPoint()}D(sr,r)
addPoint()
for(var T=0;T<o;++T)addLeg(T);(f=l)[0]+=rr
f[1]+=rr
g=1
D(sr,r)
addPoint()
for(var A=0;A<o;++A)addLeg(A)
S.equal(h,p+c)
S.equal(u,this.bounds_idx+6*this.bounds_len)}v(OreVeinGen,b)
OreVeinGen.prototype.type="OreVeinGen"
OreVeinGen.prototype.priority=10
OreVeinGen.prototype.blocksOther=g
OreVeinGen.prototype.checkBounds=function(e){e=this.bounds_idx+6*e
if(_e[0]<this.bounds_buf[e++]||_e[0]>=this.bounds_buf[e++]||_e[1]<this.bounds_buf[e++]||_e[1]>=this.bounds_buf[e++])return false
return true}
OreVeinGen.prototype.genLocal=function(e){var r=e.vd,a=e.vs,t=e.non_spatial_rand
var i=r.data
if(!i)return
var n=r.liquid
var o=a.map
var s=r.pos_world
var v=this.origin_idx,l=this.stone_type,f=this.ore_type,u=this.ore_r,c=this.vein_r,_=this.surface_offs,d=this.f32buf,h=this.num_legs,p=this.center_factor,E=this.center_chance
var g=h+1
var m
this.stepInit(s)
var T
for(var A=0;A<re;++A){if(!this.stepY(A))continue
var S=o[A]
for(var I=0;I<re;++I){var R=this.stepX(I)
if(!R)continue
for(var O=0;O<R;++O){var D=ue[O]
if(D)Or[O]=v+4*(D-1)+(D>=g?4:0)
else Or[O]=0}var L=A*re+I
var y=S[I].h
var w=y+Xe(_+.66*t.random())
var N=-1
for(var M=0;M<re;++M,L+=ae){_e[2]=s[2]+M
var b=t.random()
if(_e[2]>w){var P=_e[2]-w
if(P>4)break
var C=M&&i[L-ae]
if(!C||C>=Ge)break
b-=.25*P}var x=false
for(var k=0;k<R;++k){var F=Or[k]
if(!F){var G=Ze(0,u+2*b-1)
if(z(d,v,_e)>G*G)continue
m=f}else{q(pr,d,F,F+4,_e)
var U=pr[1]
var B=j(pr[0],d[F+3],d[F+7])
var H=Ze(0,B*c+2*b)
if(U>H*H)continue
if(U<p*B&&t.random()<E)m=f
else{if(null===l)continue
m=l}}x=true
break}if(!x)continue
var W=i[L]
if(W>=Ge)if(!he(r,W,I,A,M))continue
i[L]=m
if(n)n[L]=0
if(_e[2]>y){var V=L-ae
_e[2]--
while(V>=0&&_e[2]>=y&&(!i[V]||i[V]===K||i[V]===Y)){if(n)n[V]=0
i[V]=l
V-=ae
_e[2]--}N=L}if(ar)r.full=false}if(-1!==N){if(!T)T=[]
T.push(N)}}}if(T&&t.random()<.75)i[T[t.range(T.length)]]=f}
function oreVeinGen(e,r,a){return new OreVeinGen(e,r,a)}var wr=16
function CaveGenMaze(e,r,a){b.call(this)
tr.reseed(e)
var t=this.size=Je(randFloatExp(37,60))
this.origin=_(r[0]-t/2,r[1]-t/2,r[2])
var i=this.door_w=2+Ze(0,tr.range(5)-2)
var n={seed:e,w:t,h:t,min_dim:2+tr.range(2),door_w:i,r1:2+tr.range(7),treasure:4e-4,treasure_size:2}
var o=this.maze=x(n)
this.room_h=8
this.wood=ir[tr.range(ir.length)]
this.boundsAlloc(1)
this.boundsPush(this.bounds_idx,this.origin[0],this.origin[1],this.origin[2],this.origin[0]+t-1,this.origin[1]+t-1,this.origin[2]+this.room_h+wr-1)
var s=t*t-1
for(var v=t-1;v>=0;--v)for(var l=t-1;l>=0;--l,--s){var f=o[s]
if((15&f)===Oe)if((15&o[s-1])===Oe||(15&o[s-t])===Oe)o[s]=-16&f|C
else{var u=s
if(c(this.origin[0]+l,re)===re-1)--u
if(c(this.origin[1]+v,re)===re-1)u-=t
if(s!==u){o[u]=Oe|-16&o[u]
o[s]=-16&f|C}}}}v(CaveGenMaze,b)
CaveGenMaze.prototype.type="CaveGenMaze"
CaveGenMaze.prototype.priority=50
CaveGenMaze.prototype.dispose=function(){this.maze=null}
var Nr=_()
CaveGenMaze.prototype.genLocal=function(e){var r=e.vd,a=e.vs,t=e.non_spatial_rand
var i=r.data
if(!i)return
var n=r.liquid
var o=this.room_h,s=this.maze,v=this.size,l=this.door_w,f=this.seed,u=this.origin
var c=a.map
var _=a.owner_hexome.water_level
var d=r.pos_world,h=r.props
de(c,_,d[2])
ee(Nr,d,u)
var p=Ze(-Nr[0],0)
var E=Qe(v-Nr[0],re)
var g=Ze(-Nr[1],0)
var m=Qe(v-Nr[1],re)
var T=[]
var A=[]
var S=0
for(var I=g;I<m;++I){var R=d[1]+I
var O=R-u[1]
var D=c[I]
for(var L=p;L<E;++L){var y=d[0]+L
var w=y-u[0]+O*v
var N=s[w]
var M=15&N
if(M===De)continue
var b=N>>4
var P=ce(D,L,I)
var C=Nr[2]-b
var x=Ze(-C,0)
var k=Qe(Qe(o-C,re),P-d[2])
var F=I*re+L+x*ae
var G=u[2]-d[2]+b+1
if(G>=-4&&G<re){if(M===Se&&(2===l||4===l)&&X(f,y,R,u[2])<.25){var U=false
if((15&s[w-1])===Se||(15&s[w-v])===Se);else if((15&s[w+1])===Se){if(L<=re-l){U=true
S=0}}else if((15&s[w+v])===Se)if(I<=re-l){U=true
S=1}if(U)A.push([L,I,G,S])}if(M===Oe)T.push([L,I,G])}for(var B=x;B<k;++B,F+=ae){var H=d[2]+B-u[2]-b
var W=i[F]
if(!W)continue
if(W>=Ge)if(!he(r,W,L,I,B))continue
var V=0
if(M===Se&&H>=5)V=5===H?Ue:Ce
else if(0===H||H===o-1)V=M===Ie?Ue:Ce
else if(M===Re&&4===H){V=Ge
if(!h)h=r.props={}
h[F]={id:ve,attr1:this.wood,size:ye}}if(!(i[F]=V))r.full=false
if(n)n[F]=0}}}for(var q=0;q<T.length;++q){var z=T[q]
pe(r,z,{id:te,size:be,attr1:this.wood,rot:t.range(4),contents:[{type:le,id:oe,attr1:fe.GOLD,count:3+t.range(4)}]})}for(var Y=0;Y<A.length;++Y){var K=A[Y]
var j=K[3]
pe(r,K,{id:4===l?ne:ie,size:4===l?j?Ne:Pe:j?we:Me,attr1:this.wood,rot:j})}}
function caveGenMaze(e,r,a){return new CaveGenMaze(e,r,a)}},{"../common/globals":46,"../common/ids":47,"../common/materials_common":48,"../glov/client/quat":57,"../glov/common/rand_fast":65,"../glov/common/util":66,"../glov/common/vmath":68,"./detail_gen_base":13,"./flora_constants":16,"./line2d":18,"./line3d":19,"./maze_gen":23,"./proc_gen_biomes":30,"./proc_gen_constants":31,"./proc_gen_details":32,"./tiles":41,assert:void 0}],9:[function(e,r,a){"use strict"
a.contextDebug=contextDebug
a.contextSetDebug=contextSetDebug
a.contextSetThreadName=contextSetThreadName
a.contextThreadName=contextThreadName
a.getAccessPrerelease=getAccessPrerelease
a.setAccessPrerelease=setAccessPrerelease
var t="main"
function contextSetThreadName(e){t=e}function contextThreadName(){return t}var i=false
function contextSetDebug(e){i=e}function contextDebug(){return i}var n=false
function setAccessPrerelease(e){n=e}function getAccessPrerelease(){return n}},{}],10:[function(e,r,a){"use strict"
a.continentGet=continentGet
a.continentGetID=continentGetID
a.continentGetIDs=continentGetIDs
a.continentHandleData=continentHandleData
a.continentReady=continentReady
a.continentSeed=continentSeed
var c=e("assert")
var i=e("../glov/common/vmath").v2set
var n=e("../common/globals").ID_FACTOR
var t=e("./continent_serialize").continentDeserialize
var o=e("./proc_gen_biomes").getContinentIDsForPos
var s=e("./proc_gen_constants").HEX_HEIGHT
var h=Math.abs,v=Math.floor,_=Math.max,p=Math.min,l=Math.round
var f=256
var E=.25
var u
var g=new Uint8Array(f*f)
var m=[[f,1,1-f,-f,-1-f,-1],[f,1+f,1,-f,-1,-1+f]]
function Continent(e,r){this.cid=e
var a=l(e/n)
var t=e-a*n
this.width=f
this.height=f
this.hx=t*f
this.hy=a*f
this.init(r)}Continent.prototype.init=function(e){var r=e.elev,a=e.humidity,t=e.river,i=e.max_elevation,n=e.sea_level,o=e.water_level,s=e.classif
c(r instanceof Uint16Array)
c(a instanceof Uint8Array)
c(t instanceof Uint8Array)
c(s instanceof Uint8Array)
var v=this.total_size=f*f
this.land_range=i-n
this.max_elevation=(i-n)*E
this.water_level_source=o
this.water_level=new Uint16Array(v)
this.elev_source=r
this.elev=new Float32Array(v)
this.humidity=a
this.river=t
this.classif=s
c.equal(v,this.elev.length)
c.equal(v,this.humidity.length)
c.equal(v,this.river.length)
this.coast_distance=new Uint8Array(v)
this.flow=new Uint8Array(v)
this.default_water_level=0
this.calcElevation(n)
this.findCoast()
this.generateDF()
this.calcSlopes()
this.calcFlow()}
Continent.prototype.calcFlow=function(){var e=this.total_size,l=this.flow,f=this.river
function fillStrahler(e,r){var a=f[e]
var t=[]
for(var i=0;i<6;++i)if(i!==r&&a&1<<i)t.push(i)
var n
if(!t.length)n=1
else{var o=m[1&e]
if(1===t.length)n=fillStrahler(e+o[t[0]],(t[0]+3)%6)
else{c.equal(t.length,2)
var s=fillStrahler(e+o[t[0]],(t[0]+3)%6)
var v=fillStrahler(e+o[t[1]],(t[1]+3)%6)
if(s===v)n=s+1
else n=_(s,v)}}l[e]=p(n,31)<<3|r
return n}var r=[]
for(var a=0;a<e;++a){var t=f[a]
if(!t)continue
var i=m[1&a]
var n=false
for(var o=0;o<i.length;++o)if(t&1<<o){var s=a+i[o]
if(!f[s]){c(!n)
n=true
var v=fillStrahler(a,o)
l[s]=v<<3|7}}}for(var u=0;u<r.length;++u)l[r[u]]=7}
Continent.prototype.calcElevation=function(e){var r=this.total_size,a=this.elev_source,t=this.elev,i=this.water_level,n=this.water_level_source
for(var o=0;o<r;++o){t[o]=(a[o]-e)*E+this.default_water_level
var s=n[o]
i[o]=(s?(s-e)*E:0)+this.default_water_level}}
Continent.prototype.findCoast=function(){var e=this.total_size,r=this.elev,a=this.default_water_level
var t=this.coast=[]
for(var i=0;i<e;++i)if(r[i]>=a){var n=m[1&i]
var o=false
for(var s=0;s<n.length;++s)if(r[i+n[s]]<a){o=true
break}if(o)t.push(i)}}
Continent.prototype.generateDF=function(){g.fill(0)
var e=this.coast,r=this.coast_distance,a=this.width,t=this.height
var i=e
var n=0
for(var o=0;o<i.length;++o){var s=i[o]
r[s]=n
g[s]=1}while(i.length){n=p(n+1,255)
var v=[]
for(var l=0;l<i.length;++l){var f=i[l]
var u=m[1&f]
for(var c=0;c<u.length;++c){var _=f+u[c]
if(!g[_]){g[_]=1
r[_]=n
var d=f%a
var h=(f-d)/a
if(!d||!h||d===a-1||h===t-1);else v.push(_)}}}i=v}r[0]=p(r[1]+1,255)
r[this.total_size-1]=p(r[this.total_size-2]+1,255)}
function calcSlope(e,r,a){if(r-e<0&&a-r>0)return 0
return(a-e)/(2*s)}Continent.prototype.calcSlopes=function(){var e=this.total_size,r=this.elev,a=this.width,t=this.height
var i=this.slopes=new Float32Array(4*e)
var n=4/E/this.land_range
for(var o=1;o<t-1;++o)for(var s=1;s<a-1;++s){var v=o*a+s
var l=r[v]
var f=m[1&v]
var u=0
for(var c=0;c<3;++c){var _=r[v+f[c+3]]
var d=r[v+f[c]]
u+=h(_-l)
u+=h(d-l)
i[4*v+c]=calcSlope(_,l,d)}i[4*v+3]=u*n}}
Continent.prototype.getHumidity=function(e){return this.humidity[e]/255}
Continent.prototype.getElevation=function(e){return this.elev[e]}
Continent.prototype.getClassif=function(e){return this.classif[e]}
Continent.prototype.getRiver=function(e){return this.river[e]}
Continent.prototype.getFlowDir=function(e){return 7&this.flow[e]}
Continent.prototype.getFlowAmount=function(e){return this.flow[e]>>3}
Continent.prototype.getWaterLevel=function(e){return this.water_level[e]-1}
Continent.prototype.getCoastDistance=function(e){return this.coast_distance[e]/(this.width+this.height)}
Continent.prototype.getSlopes=function(e){return this.slopes.slice(4*e,4*e+4)}
Continent.prototype.getMinElev=function(e){var r=m[1&e]
var a=this.elev
var t=a[e]
for(var i=0;i<r.length;++i)t=p(a[e+r[i]],t)
return t}
function continentSeed(e){u={}}function continentHandleData(e){for(var r=0;r<e.length;++r){var a=e[r]
c.equal(typeof a.cid,"number")
c(!u[a.cid])
c(a.buffer instanceof Uint8Array)
u[a.cid]=new Continent(a.cid,t(a.buffer))}}Continent.prototype.getMidpointHexomePos=function(e){var r=v(this.width/2)
var a=this.hx+r
var t=v(this.hy+this.height/2+r/2)
return i(e,a,t)}
function continentGetIDs(e,r){r-=v((e+1)/2)
var a=v(e/f)
var t=v(r/f)
return{cid:a+t*n,idx:e-a*f+(r-t*f)*f}}function continentGetID(e,r){r-=v((e+1)/2)
return v(e/f)+v(r/f)*n}function continentGet(e){var r=u[e]
c(r)
return r}var d=[]
function continentReady(e,r){var a=o(d,e,r)
for(var t=0;t<a;++t){var i=d[t]
if(!u[i])return false}return true}},{"../common/globals":46,"../glov/common/vmath":68,"./continent_serialize":12,"./proc_gen_biomes":30,"./proc_gen_constants":31,assert:void 0}],11:[function(e,r,a){"use strict"
a.D_SEA2=a.D_SEA=a.D_OPEN=a.D_LAKE=a.D_INLAND_SEA=a.D_COASTLINE=a.D_BORDER=void 0
a.continentGen=continentGen
a.default_opts=void 0
var M=e("assert")
var t=e("../glov/common/rand_alea")
var n=t.randCreate
var g=t.shuffleArray
var i=e("../glov/common/util")
var V=i.clamp
var q=i.lerp
var b=i.ridx
var o=e("../glov/common/vmath")
var u=o.v2copy
var f=o.v2lengthSq
var s=o.vec2
var v=e("simplex-noise")
var l=e("./proc_gen_constants")
var c=l.C_HILLS
var d=l.C_MOUNTAINS
var h=l.C_PLAINS
var p=l.C_RIVER_DELTA
var E=l.C_WATER
var z=l.SKEW_X
var Y=Math.abs,K=Math.atan2,j=Math.ceil,A=Math.cos,X=Math.max,P=Math.min,C=Math.floor,Z=Math.round,Q=Math.pow,S=Math.sin,J=Math.sqrt,$=Math.PI
var _=256
var ee=2*$
var m=a.D_OPEN=0
var I=a.D_BORDER=1
var T=a.D_SEA=2
var R=a.D_SEA2=3
var O=a.D_INLAND_SEA=4
var D=a.D_COASTLINE=5
var L=a.D_LAKE=6
var y=a.default_opts={hex_tex_size:_,seed:1,coast:{key:"",frequency:2,amplitude:1,persistence:.5,lacunarity:{min:1.6,max:2.8,freq:.3},octaves:6,cutoff:.5,domain_warp:0,warp_freq:1,warp_amp:.1,fill_seas:true,channels:true},tslope:{key:"ts",frequency:3.5,amplitude:1,min:0,range:8,persistence:.5,lacunarity:1.33,octaves:1,domain_warp:1,warp_freq:1,warp_amp:.1},rslope:{key:"rs",frequency:1.2,amplitude:1,persistence:.5,lacunarity:1.33,octaves:1,domain_warp:1,warp_freq:1,warp_amp:.1,steps:4},river:{weight_bend:2,weight_afork:2,weight_sfork:1,max_tslope:48,tuning_h:32,show_elev:true,prune:true,mtify_prune_grace:100,mtify_prune:true},ocean:{frequency:3,amplitude:1,persistence:.5,lacunarity:2.4,octaves:3,domain_warp:1,warp_freq:1,warp_amp:1},ocean_trenches:{frequency:4,amplitude:1,persistence:.5,lacunarity:.1,octaves:2,domain_warp:1,warp_freq:1,warp_amp:1},lakes:{lake_search_radius:Z(10*_/256),lake_percent:.1,lake_k:5,min_sep:Z(40*_/256)},blur:{threshold:500,weight:1},mountainify:{peak_radius:Z(10*_/256),peak_percent:.8,peak_k:5,height_scale:3,blend_radius:Z(10*_/256),weight_local:.25,power_min:1,power_max:4,power_blend:.25,cdist_ramp:2},humidity:{frequency:3.1,amplitude:1,persistence:.4,lacunarity:4,octaves:3,domain_warp:1,warp_freq:.7,warp_amp:2,rainshadow:.5,show_relief:false},classif:{cut1:.033,cut2:.666,blur_scale:680,blur_w:10,show_rivers:false},output:{sea_range_exp:13,land_range_exp:14,sea_range:8192,land_range:16384,debug:false},early_out:null}
var re
var w
var x
var ae
var k
var F
var G
var te
var U
var N
var ie
var B
var H
var W
var ne
var oe
var se
var ve
var le
var fe
var ue
var ce
var _e
var de
var he
function setupWorkBuffers(e){ue=e*e
ce=_e=e
re=new Uint8Array(ue)
w=new Uint8Array(ue)
x=new Uint8Array(ue)
ae=new Uint32Array(ue)
k=new Uint8Array(ue)
F=new Uint8Array(ue)
G=new Uint8Array(ue)
te=new Uint16Array(ue)
U=new Uint8Array(ue)
N=new Uint16Array(ue)
ie=new Uint8Array(ue)
B=new Uint8Array(ue)
H=new Uint8Array(ue)
W=new Uint8Array(ue)
ne=new Uint8Array(ue)
oe=new Uint8Array(ue)
se=new Uint8Array(ue)
ve=new Uint32Array(ue)
le=new Uint32Array(ue)
de=[[ce,1,1-ce,-ce,-1-ce,-1],[ce,1+ce,1,-ce,-1,-1+ce]]}var pe=-1
var Ee=s()
var ge=s()
var me
var Te
var Ae
function step(e,r){return e>=r}var Se
var Ie
var Re
var Oe
function initNoise(e){Te=e
Se=new Array(Te.octaves)
for(var r=0;r<Se.length;++r)Se[r]=new v(me.seed+"n"+Te.key+r)
Ie=new Array(Te.domain_warp)
for(var a=0;a<Ie.length;++a)Ie[a]=new v(me.seed+"w"+Te.key+a)
Re=0
var t=Te.amplitude
var i=Te.persistence&&Te.persistence.max||Te.persistence
for(var n=0;n<Te.octaves;n++){Re+=t
t*=i}Oe={}
for(var o in Te){var s=Te[o]
if("object"===typeof s){Oe[o]=new v(me.seed+"f"+Te.key+o)
s.mul=.5*(s.max-s.min)
s.add=s.min+s.mul}}}var De=s()
function get(e){var r=Te[e]
if("object"!==typeof r)return r
return r.add+r.mul*Oe[e].noise2D(De[0]*r.freq,De[1]*r.freq)}function sample(){u(De,Ee)
var e=Te.warp_freq
var r=Te.warp_amp
for(var a=0;a<Te.domain_warp;++a){var t=Ie[a].noise2D(De[0]*e,De[1]*e)
var i=Ie[a].noise2D((De[0]+7)*e,De[1]*e)
De[0]+=t*r
De[1]+=i*r}var n=0
var o=Te.amplitude
var s=get("frequency")
var v=get("persistence")
var l=get("lacunarity")
for(var f=0;f<Te.octaves;f++){n+=(.5+.5*Se[f].noise2D(De[0]*s,De[1]*s))*o
o*=v
s*=l}return n/Re}var Le=1
var ye=1.5*(Le/J(3))
function hexPosToUnifPos(e,r){ge[0]=e*ye
ge[1]=r*Le-.5*Le
if(1&e)ge[1]+=.5*Le
Ee[0]=ge[0]/((ce-1)*ye)*2-1
Ee[1]=ge[1]/((_e-1.5)*Le)*2-1}var we
function generateCoastlines(){initNoise(me.coast)
if(!we)we=new Array(256)
for(var e=0;e<256;++e)we[e]=0
for(var r=0,a=0;a<_e;++a)for(var t=0;t<ce;++t,++r){hexPosToUnifPos(t,a)
var i=sample()
i*=1-f(Ee)
i=V(C(255*i),0,255)
we[i]++
re[r]=i}var n=get("cutoff")
var o=ue*(n=1-(1-n)*(1-n))
var s=0
for(s=0;o>0&&s<256;++s)o-=we[s]
for(var v=0;v<ue;++v){var l=re[v]
re[v]=l>s?255:0
w[v]=m}}function fillSeas(){var E=he.unfilled_seas=[]
var i=[]
var a=[]
function fillBorders(){for(var e=0;e<ce;++e){w[e]=I
w[(_e-1)*ce+e]=I}for(var r=0;r<_e;++r){w[ce*r]=I
w[ce*r+ce-1]=I}}fillBorders()
function tryMark(e,r){if(re[e]||w[e])return
w[e]=r
i.push(e)
a.push(e)}function spreadSeas(e){while(i.length){var r=i.pop()
var a=de[1&r]
for(var t=0;t<a.length;++t)tryMark(r+a[t],e)}}tryMark(ce+1,T)
spreadSeas(T)
var e=[]
for(var r=0;r<ce*_e;++r)if(!re[r]&&!w[r]){a=[]
tryMark(r,O)
spreadSeas(O)
e.push(a)}g(Ae,e)
e.forEach(function(e){var r=false
if(Te.channels){var a=[]
for(var t=0;t<e.length;++t)a[e[t]]=1
var i=[]
for(var n=0;n<e.length;++n){var o=e[n]
var s=de[1&o]
for(var v=0;v<s.length;++v){var l=o+s[v]
if(!a[l]){i.push(l)
a[l]=1}}}g(Ae,i)
e:for(var f=0;f<i.length;++f){var u=i[f]
var c=de[1&u]
for(var _=0;_<c.length;++_){var d=u+c[_]
if(!a[d]&&!re[d]&&w[d]===T){re[u]=0
e.push(u)
re[d]=0
e.push(d)
for(var h=0;h<e.length;++h)w[e[h]]=T
r=true
break e}}}}if(!r)if(Te.fill_seas)for(var p=0;p<e.length;++p){re[e[p]]=255
w[e[p]]=m}else E.push(e)})}function poissonSample(e,r){var _=[]
var d=e*e
var h=e/J(2)
var p=j(ce/h)
var E=j(_e/h)
var g=new Int16Array(p*E)
var t=[]
function emitSample(e){var r=e%ce
var a=(r/h|0)+((e-r)/ce/h|0)*p
_.push(e)
g[a]=_.length
t.push(e)}emitSample(Ae.range(ue))
var m
var T
function generateAround(e,r){var a=2*Ae.random()*$
var t=J(3*Ae.random()*d+d)
m=e+t*A(a)|0
T=r+t*S(a)|0}function near(){var e=2
var r=m/h|0
var a=T/h|0
var t=X(r-e,0)
var i=X(a-e,0)
var n=P(r+e+1,p)
var o=P(a+e+1,E)
for(var s=i;s<o;++s){var v=s*p
for(var l=t;l<n;++l){var f=g[v+l]
if(!f)continue
var u=(f=_[f-1])%ce
var c=(f-u)/ce
if((m-u)*(m-u)+(T-c)*(T-c)<d)return true}}return false}while(t.length){var a=Ae.range(t.length)
var i=t[a]
b(t,a)
var n=i%ce
var o=(i-n)/ce
for(var s=0;s<r;++s){generateAround(n,o)
if(m<0||m>=ce||T<0||T>=_e||near())continue
emitSample(m+T*ce)}}return _}function findMaxPerRegion(e,r,a){var t=[]
var i={}
for(var n=0;n<e.length;++n){var o=e[n]
var s=o%ce
var v=(o-s)/ce
var l=X(0,s-a)
var f=P(ce-1,s+a)
var u=X(0,v-a)
var c=P(_e-1,v+a)
var _=r[o]
var d=o
for(var h=u;h<=c;++h)for(var p=l;p<=f;++p){var E=p+h*ce
var g=r[E]
if(g>_){_=g
d=E}}if(!i[d]){i[d]=true
t.push([_,d])}}t.sort(function(e,r){var a=r[0]-e[0]
if(a)return a
M(r[1]!==e[1])
return r[1]-e[1]})
return t}function generateLakes(){Te=me.lakes
var t=he.lakes=[]
var i=he.lake_seeds=[]
function generateInlandDF(){x.fill(0)
var e=[]
var r=0
for(var a=0;a<ue;++a){if(!re[a]){x[a]=1
ie[a]=0
continue}var t=de[1&a]
for(var i=0;i<t.length;++i){var n=a+t[i]
if(!re[n]){e.push(a)
ie[a]=r
x[a]=1
break}}}while(e.length){r=P(r+1,255)
var o=[]
for(var s=0;s<e.length;++s){var v=e[s]
var l=de[1&v]
for(var f=0;f<l.length;++f){var u=v+l[f]
if(!x[u]){x[u]=1
ie[u]=r
if(w[u]!==I)o.push(u)}}}e=o}}generateInlandDF()
var e=Te,r=e.lake_search_radius,a=e.lake_k,n=e.lake_percent,o=e.min_sep
var s=findMaxPerRegion(poissonSample(r,a),ie,C(r/2))
s=s.filter(function(e){return e[0]>2})
var v=C(s.length*n)
var l=[]
var f=o*o
for(var u=0;u<s.length&&l.length<v;++u){var c=s[u][1]
var _=c%ce
var d=(c-_)/ce
var h=false
for(var p=0;p<l.length;++p){var E=l[p]
var g=_-E[0]
var m=d-E[1]
if(g*g+m*m<f){h=true
break}}if(h)continue
l.push([_,d])}function placeLake(e,r){var a=e+r*ce
w[a]=O
re[a]=0
i.push(a)
t.push(a)}for(var T=0;T<l.length;++T)placeLake(l[T][0],l[T][1])}function generateTerrainSlope(){initNoise(me.tslope)
for(var e=0;e<_e;++e)for(var r=0;r<ce;++r){hexPosToUnifPos(r,e)
var a=sample()
var t=get("min")
var i=get("range")
a=V(t+C(a*i),0,255)
k[e*ce+r]=a}}function generateRiverSlope(){initNoise(me.rslope)
for(var e=0;e<_e;++e)for(var r=0;r<ce;++r){hexPosToUnifPos(r,e)
var a=sample()
a=V(C(a*me.rslope.steps),0,me.rslope.steps-1)
F[e*ce+r]=a+1}}function growRivers(){Te=me.river
G.fill(0)
te.fill(0)
var N=[]
var l=[]
function findCandidates(){var e=he,r=e.unfilled_seas,a=e.lake_seeds
var n=[]
function tryMark(e,r,a){var t=w[e]
if(t!==T&&t!==O){if(t===m){w[e]=D
var i=(a+3)%6
G[e]=1<<i
te[e]=F[e]
N.push(e)
l.push(i)}return}w[e]=r
n.push(e)}function spreadSeas(e){while(n.length){var r=Ae.range(n.length)
var a=n[r]
b(n,r)
var t=de[1&a]
for(var i=0;i<t.length;++i)tryMark(a+t[i],e,i)}}function tryMarkXY(e,r,a){tryMark(r*ce+e,a||R)}tryMarkXY(1,1)
tryMarkXY(ce-2,1)
tryMarkXY(ce-2,_e-2)
tryMarkXY(1,_e-2)
for(var t=0;t<r.length;++t){var i=r[t]
var o=i[Ae.range(i.length)]
tryMarkXY(o%ce,C(o/ce))}spreadSeas(R)
he.ocean_coastlines=N.slice(0)
for(var s=0;s<a.length;++s){var v=a[s]
tryMarkXY(v%ce,C(v/ce),L)}spreadSeas(L)}findCandidates()
function findBorderMinDist(){x.fill(0)
var e=N
var r=0
for(var a=0;a<e.length;++a){var t=e[a]
x[t]=1}while(e.length){r=P(r+1,255)
var i=[]
for(var n=0;n<e.length;++n){var o=e[n]
var s=de[1&o]
for(var v=0;v<s.length;++v){var l=o+s[v]
if(!x[l]&&!re[l]){x[l]=1
if(w[l]===I){he.border_min_dist=r
return}else i.push(l)}}}e=i}M(false)
he.border_min_dist=0}findBorderMinDist()
if("river"===me.early_out)return
var r=N
function filterCoastalRivers(){var v=[[],[],[]]
N.forEach(function(e){var r=de[1&e]
var a=0
var t=0
for(var i=0;i<r.length;++i){var n=e+r[i]
if(!re[n]){t|=1<<i;++a}}if(a>=4)return
M(a)
if(1===a){v[0].push(e)
return}t|=t<<6
var o=0
while(t&1<<o)o++
while(!(t&1<<o))o++
var s=0
while(t&1<<o){o++;++s}if(s!==a)return
if(!Ae.range(2===a?4:2))v[a-1].push(e)})
var e=[]
N=[]
for(var r=0;r<v.length;++r){var a=v[r]
for(var t=0;t<a.length;++t){var i=a[t]
if(e[i])continue
N.push(i)
var n=de[1&i]
for(var o=0;o<n.length;++o)e[i+n[o]]=true}}}filterCoastalRivers()
function grow(){var f=10
var e=Te.weight_bend+Te.weight_sfork+Te.weight_afork
var u=[]
var c=[]
var _=me.river.tuning_h
for(var r=0;r<=f;++r){u[r]=[[]]
c[r]=0}for(var a=0;a<N.length;++a){var t=N[a]
var i=Ae.random()
i=1+C(i*i*i*f)
fe[t]=i
u[i][0].push(t)}var d
function chooseNode(){var e=Infinity
for(var r=f;r>=0;--r)e=P(e,c[r])
for(var a=f;a>=0;--a){var t=u[a]
for(var i=0;i<_;++i){var n=e+i
var o=t[n]
if(o){var s=Ae.range(o.length)
var v=o[s]
b(o,s)
if(!o.length){delete t[n]
var l=c[a]
M.equal(l,n)
while(!t[l]&&l<t.length)++l
if(l===t.length)l=Infinity
c[a]=l}d=a
return v}}}return-1}function validGrowth(e,r){var a=te[e]+F[r]
var t=de[1&r]
for(var i=0;i<t.length;++i){var n=r+t[i]
if(G[n]){var o=a-te[n]
if(Y(o)>me.river.max_tslope)return false}}return true}while(true){var n=chooseNode()
if(-1===n)break
var o=de[1&n]
var s=[]
var v=G[n]
var l=v|v<<1|v>>1|v>>5|v<<5
for(var h=0;h<o.length;++h){if(1<<h&l)continue
var p=n+o[h]
if(!re[p]||G[p])continue
if(validGrowth(n,p))s.push([p,h])}if(!s.length)continue
var E=false
if(s.length>1){var g=1
var m=Ae.range(e)
if(m>=Te.weight_bend){g=2
if(m-Te.weight_bend>=Te.weight_sfork)E=true}for(var T=0;T<g;++T){var A=s[T]
var S=T+Ae.range(s.length-T)
s[T]=s[S]
s[S]=A}s.length=g}for(var I=0;I<s.length;++I){var R=s[I][0]
var O=s[I][1]
var D=te[n]+F[R]
var L=E?1===I?d-1:d:s.length>1?d-1:d
L=X(0,L)
fe[R]=L
te[R]=D
G[R]=1<<(O+3)%6
G[n]|=1<<O
c[L]=P(c[L],D)
var y=u[L]
var w=y[D]
if(!w)w=y[D]=[]
w.push(R)}}}grow()
function computeStrahler(){function fillStrahler(e,r){var a=G[e]
var t=[]
for(var i=0;i<6;++i)if(i!==r&&a&1<<i)t.push(i)
var n
if(!t.length)n=1
else{var o=de[1&e]
if(1===t.length)n=fillStrahler(e+o[t[0]],(t[0]+3)%6)
else{M.equal(t.length,2)
var s=fillStrahler(e+o[t[0]],(t[0]+3)%6)
var v=fillStrahler(e+o[t[1]],(t[1]+3)%6)
if(s===v)n=s+1
else n=X(s,v)}}return U[e]=n}for(var e=0;e<r.length;++e)fillStrahler(r[e],l[e])}computeStrahler()
function pruneRivers(){for(var e=0;e<ue;++e)if(1===U[e]){var r=G[e]
G[e]=0
U[e]=0
te[e]=0
var a=de[1&e]
for(var t=0;t<6;++t)if(r&1<<t){var i=e+a[t]
G[i]&=~(1<<(t+3)%6)}}}if(Te.prune){pruneRivers()
computeStrahler()}function buildUpHeight(){x.fill(0)
var e=[]
for(var r=0;r<ue;++r)if(G[r])e.push(r)
while(e.length){var a=[]
for(var t=0;t<e.length;++t){var i=e[t]
var n=de[1&i]
var o=te[i]+k[i]
for(var s=0;s<n.length;++s){var v=i+n[s]
if(!G[v]&&re[v]&&255!==x[v]){if(!x[v]){te[v]=0
a.push(v)}te[v]+=o
x[v]++}}}for(var l=0;l<a.length;++l){var f=a[l]
te[f]/=x[f]
x[f]=255}e=a}}buildUpHeight()}function generateOceanDistanceField(){x.fill(0)
var e=he.ocean_coastlines
var r=0
for(var a=0;a<e.length;++a){var t=e[a]
H[t]=r
x[t]=1}while(e.length){r=P(r+1,255)
var i=[]
for(var n=0;n<e.length;++n){var o=e[n]
var s=de[1&o]
for(var v=0;v<s.length;++v){var l=o+s[v]
if(!x[l]){x[l]=1
H[l]=r
if(w[l]!==I)i.push(l)}}}e=i}H[0]=P(H[1]+1,255)
H[ue-1]=P(H[ue-2]+1,255)}function generateOceanTrenches(e,r){initNoise(me.ocean_trenches)
hexPosToUnifPos(e,r)
var a=step(sample(),.8)
if(a){hexPosToUnifPos(.5*e,.5*r)
a=30*sample()}else a=10*sample()
return a}function generateShallows(e,r){initNoise(me.ocean_trenches)
hexPosToUnifPos(.8*e,20+.8*r)
return step(sample(),.65)}function generateOcean(){var e=he.border_min_dist
initNoise(me.ocean)
ne.fill(0)
for(var r=0;r<_e;++r)for(var a=0;a<ce;++a){var t=r*ce+a
if(w[t]===R||w[t]===I){hexPosToUnifPos(a,r)
var i=sample()
var n=V(H[t]/e,0,1)
n-=i*(.5-Y(n-.5))
if(B[t]<W[t])te[t]=B[t]*B[t]
else{n=w[t]===I?1:n
te[t]=V(70*n+generateOceanTrenches(r,a),0,255)
if(n<.05)ne[t]=generateShallows(a,r)}}}}function generateOutputElevation(){var e=50*me.rslope.steps+80
var r=he.voxel_scale=1/e*me.output.land_range/2
var a=me.output.sea_range
for(var t=0;t<ue;++t){var i=te[t]
if(re[t])i=a+i*r
else if(ne[t])i=a
else i=a-1-i/255*a
te[t]=X(0,Z(i))}N.fill(0)}function fixupCoastalWaters(){var e=me.output.sea_range
for(var r=0;r<ue;++r)if(w[r]===R){var a=0
var t=Infinity
var i=de[1&r]
for(var n=0;n<i.length;++n){var o=r+i[n]
if(re[o]){++a
var s=te[o]-e
t=P(t,s)}}if(a&&B[r]>=W[r]&&!ne[r])te[r]=X(te[r],e-X(t,1))}var v=he.voxel_scale
for(var l=0;l<ue;++l)if(te[l]===e&&!G[l])te[l]=e+P(F[l],k[l])*v*.5}function blurExtremeSlopes(){var e=Te=me.blur,r=e.threshold,a=e.weight
var t=[]
for(var i=0;i<ue;++i){if(!re[i]||G[i])continue
var n=te[i]
var o=de[1&i]
var s=false
for(var v=0;v<o.length;++v){var l=i+o[v]
if(te[l]-n>r)s=true}if(s){var f=n
for(var u=0;u<o.length;++u){var c=i+o[u]
var _=te[c]
f+=X(me.output.sea_range,_)}t.push([i,q(a,n,Z(f/7))])}}for(var d=0;d<t.length;++d){var h=t[d]
te[h[0]]=h[1]}}function fillLakes(){var e=he.lakes
x.fill(0)
function fillLake(e){W[e]=0
var r=te[e]
x[e]=1
var l=[]
var f={}
var u=[]
var c=r
var a=[]
function addPos(e){u.push(e)
var r=de[1&e]
for(var a=0;a<r.length;++a){var t=e+r[a]
if(!x[t]){var i=te[t]
if(i<c)return false
var n=l[i]
if(!n)n=l[i]=[]
n.push(t)
x[t]=1
delete f[t]
var o=de[1&t]
for(var s=0;s<o.length;++s){var v=t+o[s]
if(!x[v]&&!f[v])f[v]=te[v]}}}return true}if(!addPos(e))return
e:do{var t=l[++c]
var i=u.length
if(t){for(var n=0;n<t.length;++n)if(!addPos(t[n])){u.length=i
break e}var o=true
for(var s in f)if(f[s]<=c){o=false
break}if(o){r=c
a.push([r,u.length])}}}while(true)
if(!a.length)return
var v=C(.5*a.length)
v=a[v]
u.length=v[1]
r=v[0]+1
for(var _=0;_<u.length;++_){var d=u[_]
N[d]=r
re[d]=0}for(var h in l){var p=Number(h)
if(p>r){var E=l[p]
for(var g=0;g<E.length;++g)N[E[g]]=r}}}for(var r=0;r<e.length;++r)fillLake(e[r])}function pruneFloodedRivers(){for(var e=0;e<ue;++e){if(!G[e])continue
var r=N[e]
if(r&&te[e]<r)G[e]=0}}function generateCoastDistanceField(){x.fill(0)
function findCoast(){var e=me.output.sea_range
var r=[]
for(var a=0;a<ue;++a)if(te[a]>=(N[a]||e)){var t=de[1&a]
var i=false
for(var n=0;n<t.length;++n){var o=a+t[n]
if(te[o]<(N[o]||e)){i=true
break}}if(i)r.push(a)}return r}var e=findCoast()
var r=0
for(var a=0;a<e.length;++a){var t=e[a]
ie[t]=r
x[t]=1}while(e.length){r=P(r+1,255)
var i=[]
for(var n=0;n<e.length;++n){var o=e[n]
var s=de[1&o]
for(var v=0;v<s.length;++v){var l=o+s[v]
if(!x[l]){x[l]=1
ie[l]=r
if(w[l]!==I)i.push(l)}}}e=i}ie[0]=P(ie[1]+1,255)
ie[ue-1]=P(ie[ue-2]+1,255)}function generateRiverMouthDistanceField(){x.fill(0)
B.fill(255)
W.fill(0)
var e=[]
var r=0
var a=0
for(var t=0;t<G.length;++t)if(G[t]&&re[t]){W[t]=U[t]
var i=de[1&t]
for(var n=0;n<i.length;++n){var o=t+i[n]
if(!re[o]){e.push(o)
W[o]=W[t]}}}for(var s=0;s<e.length;++s){var v=e[s]
B[v]=0
x[v]=1}while(e.length){r=P(r+1,255)
var l=[]
for(var f=0;f<e.length;++f){var u=e[f]
a=W[u]
var c=de[1&u]
for(var _=0;_<c.length;++_){var d=u+c[_]
if(!x[d]){x[d]=1
B[d]=r
W[d]=a
if(w[d]!==I)l.push(d)}}}e=l}B[0]=P(B[1]+1,255)
B[ue-1]=P(B[ue-2]+1,255)}function mountainify(){var e=Te=me.mountainify,k=e.cdist_ramp,a=e.peak_radius,t=e.peak_percent,r=e.peak_k
var i
i=poissonSample(a,r).filter(function(e){return re[e]})
function choosePeaks(){var e=findMaxPerRegion(i,te,a/2|0)
var r=X(1,j(t*e.length))
return(e=e.slice(0,r)).map(function(e){return e[1]})}var n=choosePeaks()
var o=Te,F=o.blend_radius,G=o.height_scale,U=o.weight_local,B=o.power_max,H=o.power_min,W=o.power_blend
function growMountain(e){var r=F*F
var a=j(F*z)
var t=1-U
var i=0
var n=0
var o=e%ce
var s=(e-o)/ce
for(var v=-a;v<=a;++v)for(var l=-F;l<=F;++l){var f=v*v+l*l
if(f>=r)continue
var u=o+v
var c=s+l
if(u<0||u>=ce||c<0||c>=_e)continue
if(!re[c*ce+u])continue
var _=f/r
i+=te[c*ce+u]*_
n+=_}var d=te[e]-(i/=n)
if(d<10)return
var h=$/6
var p=0
var E=[[-.5,J(.75),$/6],[-1,0,3*$/6],[-.5,-J(.75),5*$/6],[.5,-J(.75),7*$/6],[1,0,9*$/6],[.5,J(.75),11*$/6]]
for(var g=0;g<E.length;++g){var m=Z(o+E[g][0]*F/2/z)
var T=Z(s+E[g][1]*F/2)
m=V(m,0,ce-1)
T=V(T,0,_e-1)
var A=te[m+T*ce]
if(A>p){p=A
h=E[g][2]}}for(var S=-a;S<=a;++S)for(var I=-F;I<=F;++I){var R=o+S
var O=s+I
var D=(R-o)/z
var L=O-s
if((1&o)!==(1&R))if(1&o)L-=.5
else L+=.5
var y=D*D+L*L
if(y>=r)continue
if(R<0||R>=ce||O<0||O>=_e)continue
var w=O*ce+R
if(!re[w])continue
var N=te[w]-i
var M=1-J(y)/F
var b=K(D,L)
b=Y(b=(b+h+$)%ee-$)/$
b=V((b-(1-W)/2)/W,0,1)
var P=q(b,H,B)
M=Q(M,P)
var C=ie[w]
if(k)M*=V(C/k,0,1)
var x=(U*X(0,N)+t*d)*G*M
ae[w]=X(ae[w],x)}}function applyGrowth(){for(var e=0;e<ue;++e)te[e]+=ae[e]}ae.fill(0)
for(var s=0;s<n.length;++s)growMountain(n[s])
applyGrowth()}function pruneUphillRivers(){if(!(Te=me.river).mtify_prune)return
var u=Te.mtify_prune_grace
function clearRiver(e,r){var a=G[e]
var t=de[1&e]
for(var i=0;i<6;++i)if(i!==r&&a&1<<i)clearRiver(e+t[i],(i+3)%6)
U[e]=0
G[e]=0}function fillStrahler(e,r){var a=te[e]
var t=G[e]
var i=[]
var n=de[1&e]
for(var o=0;o<6;++o)if(o!==r&&t&1<<o){var s=e+n[o]
if(te[s]<a)if(te[s]<a-u){G[e]&=~(1<<o)
clearRiver(s,(o+3)%6)}else{te[s]=a
i.push(o)}else i.push(o)}var v
if(!i.length)v=1
else if(1===i.length)v=fillStrahler(e+n[i[0]],(i[0]+3)%6)
else{M.equal(i.length,2)
var l=fillStrahler(e+n[i[0]],(i[0]+3)%6)
var f=fillStrahler(e+n[i[1]],(i[1]+3)%6)
if(l===f)v=l+1
else v=X(l,f)}return U[e]=v}for(var e=0;e<ue;++e){var r=G[e]
if(!r)continue
var a=de[1&e]
var t=false
for(var i=0;i<a.length;++i)if(r&1<<i){var n=e+a[i]
if(!G[n]){M(!t)
t=true
fillStrahler(e,i)}}}}function generateHumidity(){var l=4096/me.output.land_range
function generateSlope(){for(var e=0;e<_e;++e)for(var r=0;r<ce;++r){var a=e*ce+r
if(re[a]){var t=te[a]
var i=0
var n=de[1&r]
for(var o=1;o<6;++o){if(3===o)continue
var s=a+n[o]
var v=te[s]
if(o<3)i+=t-v
else i+=v-t}oe[a]=V(128+i*l,0,255)}else oe[a]=128}}generateSlope()
if(me.humidity.show_relief)return
function blurSlope(){for(var e=0;e<_e;++e)for(var r=0;r<ce;++r){var a=e*ce+r
if(re[a]){var t=de[1&r]
var i=oe[a]
var n=1
for(var o=1;o<6;++o){var s=a+t[o]
if(re[s]){i+=oe[s]
n++}}oe[a]=Z(i/n)}}}blurSlope()
function addToNoise(){initNoise(me.humidity)
for(var e=0;e<_e;++e)for(var r=0;r<ce;++r){var a=e*ce+r
hexPosToUnifPos(r,e)
var t=sample()
var i=(oe[a]-128)/127
i=(i>=0?.25:-.25)+.75*i
var n=get("rainshadow")
i*=n
oe[a]=V(255*(t=(t+i+n)/(1+2*n)),0,255)}}addToNoise()}function determineClassification(){var e=Te=me.classif,i=e.cut1,n=e.cut2,o=e.blur_scale,_=e.blur_w
function blurHeight(){var e=2*_+1
var r=1/e
var a=me.output.sea_range
for(var t=0;t<_e;++t)for(var i=0;i<=ce-e;++i){var n=i+t*ce
var o=0
for(var s=0;s<e;++s)o+=X(a,te[n+s])
ve[n+_]=Z(o*r)}for(var v=0;v<_e-e;++v)for(var l=_;l<=ce-_;++l){var f=l+v*ce
var u=0
for(var c=0;c<e;++c)u+=ve[f+c*ce]
le[f+_*ce]=Z(u*r)}}function classifFromDiff(){for(var e=0;e<ue;++e){var r=void 0
if(!re[e])if(0===B[e]&&W[e]>1)r=p
else r=E
else{var a=te[e]
var t=(a-(le[e]||a))/o
r=t>n?d:t>i?c:h}se[e]=r}}blurHeight()
classifFromDiff()}function continentGen(e){var r=Date.now()
if("number"===typeof e)(me=y).seed=e
else{me=e
M.equal(typeof me.seed,"number")}var a=me.hex_tex_size
var t=me.output.debug
if(a!==pe)setupWorkBuffers(a)
fe=[]
he={}
Ae=n(me.seed)
w.fill(0)
generateCoastlines()
fillSeas()
generateLakes()
generateTerrainSlope()
generateRiverSlope()
growRivers()
pruneFloodedRivers()
generateOceanDistanceField()
generateRiverMouthDistanceField()
generateOcean()
generateOutputElevation()
fixupCoastalWaters()
blurExtremeSlopes()
fillLakes()
pruneFloodedRivers()
generateCoastDistanceField()
generateRiverMouthDistanceField()
mountainify()
pruneUphillRivers()
if("river"!==me.early_out)generateHumidity()
determineClassification()
var i={sea_level:me.output.sea_range,max_elevation:me.output.sea_range+me.output.land_range}
if(t){i.land=re
i.fill=w
i.tslope=k
i.rslope=F
i.river=G
i.elev=te
i.water_level=N
i.rstrahler=U
i.humidity=oe
i.classif=se
i.coast_distance=ie
i.ocean_distance=H
i.debug_priority=fe
i.blur_temp1=ve
i.blur_temp2=le}else{i.elev=te.slice(0)
i.humidity=oe.slice(0)
i.river=G.slice(0)
i.water_level=N.slice(0)
i.classif=se.slice(0)}i.time=Date.now()-r
return i}},{"../glov/common/rand_alea":64,"../glov/common/util":66,"../glov/common/vmath":68,"./proc_gen_constants":31,assert:void 0,"simplex-noise":void 0}],12:[function(e,r,a){"use strict"
a.continentDeserialize=continentDeserialize
a.continentSerialize=continentSerialize
a.encodeDeltaPakInt=encodeDeltaPakInt
a.encodeRLEDict=encodeRLEDict
a.encodeRLEU2=encodeRLEU2
a.encodeRLEU3=encodeRLEU3
a.encodeRLEZeroes=encodeRLEZeroes
var v=e("assert")
var t=e("../glov/common/packet.js"),l=t.packetCreate,f=t.packetFromBuffer,u=t.PACKET_DEBUG
var c=2
var i=1
var n=2
var o=3
var s=4
var _=5
var d=["elev","water_level","humidity","river","classif"]
var h={elev:i,water_level:n,humidity:i,river:o,classif:_}
var p={elev:i,water_level:n,humidity:i,river:o,classif:s}
var E={elev:Uint16Array,water_level:Uint16Array,humidity:Uint8Array,river:Uint8Array,classif:Uint8Array}
function encodeRLEZeroes(e,r){var a=r.length
var t=0
for(var i=0;i<a;++i){var n=r[i]
if(n){if(t){e.writeInt(t)
t=0}e.writeInt(n)}else{if(!t)e.writeInt(n)
t++}}if(t)e.writeInt(t)}function decodeRLEZeroes(e,r){var a=0
while(a<e.length){var t=r.readInt()
var i=1
if(!t)i=r.readInt()
v(a+i<=e.length)
for(var n=0;n<i;++n)e[a++]=t}}function encodeRLEU2(r,e){var a=e[0]
var t=e.length
var i=0
function writecv(){var e=a<<6|i
r.writeU8(e)}for(var n=1;n<t;++n)if(e[n]!==a||63===i){writecv()
i=0
a=e[n]}else i++
writecv()}function encodeRLEU3(r,e){var a=e[0]
var t=e.length
var i=0
function writecv(){var e=a<<5|i
r.writeU8(e)}for(var n=1;n<t;++n)if(e[n]!==a||31===i){writecv()
i=0
a=e[n]}else i++
writecv()}function decodeRLEU2(e,r){var a=0
while(a<e.length){var t=r.readU8()
var i=1+(63&t)
t>>>=6
v(a+i<=e.length)
for(var n=0;n<i;++n)e[a++]=t}}function decodeRLEU3(e,r){var a=0
while(a<e.length){var t=r.readU8()
var i=1+(31&t)
t>>>=5
v(a+i<=e.length)
for(var n=0;n<i;++n)e[a++]=t}}function encodeRLEDict(r,e){var a=e[0]
var t=e.length
var i=0
var n=[]
var o=0
function writecv(){r.writeInt(i)
var e=n[a]
if(void 0!==e)r.writeInt(e)
else{e=n[a]=o++
r.writeInt(e)
r.writeInt(a)}}for(var s=1;s<t;++s)if(e[s]!==a){writecv()
i=0
a=e[s]}else i++
writecv()}function decodeRLEDict(e,r){var a=0
var t=[]
while(a<e.length){var i=r.readInt()+1
var n=r.readInt()
var o=t[n]
if(void 0===o)o=t[n]=r.readInt()
v(a+i<=e.length)
for(var s=0;s<i;++s)e[a++]=o}}function encodeDeltaPakInt(e,r){var a=124
var t=r.length
for(var i=0;i<t;++i){var n=r[i]-a+124
e.writeInt(n)
a=r[i]}}function decodeDeltaPakInt(e,r){var a=e.length
var t=124
for(var i=0;i<a;++i){t+=r.readInt()-124
e[i]=t}}function encodeToPacket(e,r,a){switch(r){case i:encodeDeltaPakInt(e,a)
break
case n:encodeRLEDict(e,a)
break
case o:encodeRLEZeroes(e,a)
break
case s:encodeRLEU2(e,a)
break
case _:encodeRLEU3(e,a)
break
default:v()}}function decodeFromPacket(e,r,a){switch(r){case i:decodeDeltaPakInt(e,a)
break
case n:decodeRLEDict(e,a)
break
case o:decodeRLEZeroes(e,a)
break
case s:decodeRLEU2(e,a)
break
case _:decodeRLEU3(e,a)
break
default:v()}}var g=227
function continentSerialize(r,e){var a=r.sea_level,t=r.max_elevation
var i=r.elev.length
var n=l(e?u:0,4*i)
n.writeFlags()
n.writeInt(c)
n.writeInt(a)
n.writeInt(t)
n.writeInt(i)
d.forEach(function(e){v(r[e]instanceof E[e])
n.writeInt(g)
n.writeInt(h[e])
encodeToPacket(n,h[e],r[e])})
n.makeReadable()
var o=n.getBufferLen()
var s=n.getBuffer().slice(0,o)
n.pool()
return s}function continentDeserialize(e){var i={}
var n=f(e,e.length,false)
n.readFlags()
var o=n.readInt()
i.sea_level=n.readInt()
i.max_elevation=n.readInt()
var s=n.readInt()
v(s<=262144)
d.forEach(function(e){var r=n.readInt()
v.equal(r,g)
var a=E[e]
var t=i[e]=new a(s)
if(o>1)decodeFromPacket(t,n.readInt(),n)
else decodeFromPacket(t,p[e],n)})
return i}},{"../glov/common/packet.js":63,assert:void 0}],13:[function(e,r,a){"use strict"
a.DETAIL_ZOFFS=a.DETAIL_Z0=void 0
a.DetailGenBase=DetailGenBase
a.blocksAlways=blocksAlways
a.blocksNever=blocksNever
a.bounds_z=void 0
a.maxSurfaceClear=maxSurfaceClear
a.step_pos=void 0
a.surfaceCheckSetParams=surfaceCheckSetParams
a.tryDeleteProp=tryDeleteProp
a.tryPlaceProp=tryPlaceProp
var o=a.bounds_z=new Array(32)
var s=a.step_pos=new Int32Array(3)
var t=a.DETAIL_ZOFFS=16
a.DETAIL_Z0=-t
var O=e("assert")
var i=e("../common/globals.js"),D=i.CHUNK_SIZE,l=i.CS2
var f=Math.abs,u=Math.ceil,v=Math.floor,L=Math.max,y=Math.min
var n=e("./proc_gen_details.js").i32Alloc
var c=e("./tiles.js"),w=c.TILE_PROP_BASE,_=c.TILE_PROP_MAX
function blocksNever(){return false}function blocksAlways(){return true}var d
var h
var p
function surfaceCheckSetParams(e,r,a){d=r
h=e
p=a}function maxSurfaceClear(e,r,a){var t=e[r]
var i=t.h
if(f(p-i)>3*D)return i
var n=1
if(t.hydro_pen>-4)n=-u(t.hydro_pen+5)
if(i<=d+10){var o=0
var s=e[r-1]
if(s)o=L(o,f(i-s.h))
if(s=e[r+1])o=L(o,f(i-s.h))
if(s=a>0&&h[a-1][r])o=L(o,f(i-s.h))
if(s=a<D-1&&h[a+1][r])o=L(o,f(i-s.h))
var v=L(o,1)+2
if(i<=d+v)n=y(n,-v)}return i+n}var E=new Int32Array(3)
var N
function findProp(e,r,a,t,i){O(r>=w)
if(r>_)return null
if(!e.props)return null
var n=r-w
for(var o=n;o>=0;--o){E[2]=i-o
if(E[2]<0)continue
for(var s=n-o;s>=0;--s){E[1]=t-s
if(E[1]<0)continue
var v=n-o-s
E[0]=a-v
if(E[0]<0)continue
N=(E[2]*D+E[1])*D+E[0]
var l=e.props[N]
if(l&&l.size[0]>v&&l.size[1]>s&&l.size[2]>o)return l}}return null}function findDeletableProp(e,r,a,t,i){var n=findProp(e,r,a,t,i)
if(!n)return null
if(E[0]+n.size[0]>D||E[1]+n.size[1]>D||E[2]+n.size[2]>D)return null
return n}function deleteProp(e,r,a){var t=a.size
delete e.props[r]
for(var i=0;i<t[2];++i)for(var n=0;n<t[1];++n){var o=r+i*l+n*D
for(var s=0;s<t[0];++s,++o){var v=e.data[o]
O.equal(v,w+s+n+i)
e.data[o]=0}}}function tryDeleteProp(e,r,a,t,i){var n=findDeletableProp(e,r,a,t,i)
if(!n)return false
deleteProp(e,N,n)
return true}function tryPlaceProp(e,r,a,t){if(!t)t=0
if(r[0]<0||r[1]<0||r[0]+a.size[0]>D||r[1]+a.size[1]>D)O(false,"Prop must not cross XY chunk boundaries")
O(r[2]>=-D&&r[2]<D)
var i=e.data
O(i)
var n=L(0,r[2])
var o=y(D,r[2]+a.size[2])
var s=L(0,r[1])
var v=y(D,r[1]+a.size[1])
var l=L(0,r[0])
var f=y(D,r[0]+a.size[0])
var u=[]
for(var c=n;c<o;++c)for(var _=s;_<v;++_)for(var d=l;d<f;++d){var h=i[(c*D+_)*D+d]
if(h>=w){var p=findDeletableProp(e,h,d,_,c)
if(!p)return false
u.push([N,p])}}for(var E=0;E<u.length;++E){var g=u[E]
deleteProp(e,g[0],g[1])}if(r[2]>=0&&r[2]<D){if(!e.props)e.props={}
var m=(r[2]*D+r[1])*D+r[0]
e.props[m]=a}var T=e.liquid
if(!T&&t){e.alloc(true)
T=e.liquid}for(var A=n;A<o;++A)for(var S=s;S<v;++S)for(var I=l;I<f;++I){var R=(A*D+S)*D+I
i[R]=w+(A-r[2])+(S-r[1])+(I-r[0])
if(T)T[R]=t}return true}var g={bounds_buf:1,bounds_len:1,f32buf:1,bounds_idx:1,last_bits:1,last_use_time:1,cleanup:1,origin_idx:1,owner_hexome:1}
function preserveArrays(e){if(!e||"string"===typeof e)return e
else if(e.length){var r=[]
for(var a=0;a<e.length;++a)r.push(preserveArrays(e[a]))
return r}else if("object"===typeof e){var t={}
for(var i in e)t[i]=preserveArrays(e[i])
return t}return e}function DetailGenBase(e,r,a){}DetailGenBase.prototype.type="DetailGenBase"
DetailGenBase.prototype.priority=100
DetailGenBase.prototype.toJSON=function(){var e={}
var r=this
for(var a in r){var t=r[a]
if(g[a]||"function"===typeof t);else if(t&&t.length>64)e[a]="(length="+t.length+")"
else e[a]=preserveArrays(t)}var i=this.bounds_idx,n=this.bounds_buf,o=this.bounds_len
if(o&&!e.bounds){var s=[]
for(var v=0;v<o;++v){var l=i+6*v
s.push("["+n[l]+","+n[l+2]+","+n[l+4]+"]-["+n[l+1]+","+n[l+3]+","+n[l+5]+"]")}e.bounds=s.join(", ")}if(this.getDebugLines)e.lines=this.getDebugLines()
return e}
DetailGenBase.prototype.cleanup=null
DetailGenBase.prototype.dispose=function(){}
DetailGenBase.prototype.blockable=false
DetailGenBase.prototype.blocked_check=false
DetailGenBase.prototype.blocked=false
DetailGenBase.prototype.blocksOther=blocksNever
DetailGenBase.prototype.boundsAlloc=function(e){var r=n(6*e),a=r[0],t=r[1]
this.bounds_buf=a
this.bounds_idx=t
this.bounds_len=e}
DetailGenBase.prototype.boundsPush=function(e,r,a,t,i,n,o){this.bounds_buf[e++]=v(r)
this.bounds_buf[e++]=v(i+1)
this.bounds_buf[e++]=v(a)
this.bounds_buf[e++]=v(n+1)
this.bounds_buf[e++]=v(t)
this.bounds_buf[e++]=v(o+1)
return e}
var m=new Array(32)
var T=new Array(32)
var A
var S
var I
var R
var M
DetailGenBase.prototype.stepInit=function(e){var r=this.last_bits
M=this.bounds_buf
R=this.bounds_idx
for(var a=S=0;a<this.bounds_len;++a)if(r&1<<a)m[S++]=a
A=e}
DetailGenBase.prototype.stepY=function(e){var r=A[1]+e
for(var a=I=0;a<S;++a){var t=m[a]
var i=R+6*t+2
if(r>=M[i++]&&r<M[i])T[I++]=t}if(!I)return false
s[1]=r
return true}
DetailGenBase.prototype.stepX=function(e){var r=A[0]+e
var a=0
for(var t=0;t<I;++t){var i=T[t]
var n=R+6*i
if(r>=M[n++]&&r<M[n])o[a++]=i}s[0]=r
return a}},{"../common/globals.js":46,"./proc_gen_details.js":32,"./tiles.js":41,assert:void 0}],14:[function(e,r,a){"use strict"
a.renderedDetailGen=renderedDetailGen
var P=e("assert")
var t=e("../glov/common/util")
var C=t.cloneShallow
var i=t.inherits
var x=e("../glov/common/vmath").vec3
var n=e("../common/globals")
var k=n.CHUNK_SIZE
var F=n.CS2
var o=e("./detail_gen_base")
var s=o.blocksNever
var v=o.DETAIL_ZOFFS
var l=o.DetailGenBase
var G=o.tryDeleteProp
var U=o.tryPlaceProp
var B=e("./proc_gen").renderDetail
var f=e("./tiles")
var H=f.TILE_AIR
var W=f.TILE_PROP_BASE
var V=f.TILE_WATER
var q=Math.max,z=Math.min
function RenderedDetailGen(e){l.call(this)
for(var r in e)switch(r){case"priority":this.priority+=e.priority
break
default:P(!this[r])
this[r]=e[r]}this.rendered=false
this.vd=null
this.boundsAlloc(1)
var a=this.pos_world,t=this.size
this.boundsPush(this.bounds_idx,a[0],a[1],a[2],a[0]+t[0]-1,a[1]+t[1]-1,a[2]+t[2]-1)
if(this.detail_type.unblockable)this.blockable=false
else{this.blocked_origin=x(this.origin[0],this.origin[1],this.origin[2]-v)
var i=this.detail_type.exclusion_calced
if(!i){i=this.detail_type.exclusion
i=this.detail_type.exclusion_calced=x(i[0],i[1],i[2]+v)}this.blocked_size=i
this.blocked_r=-1}}i(RenderedDetailGen,l)
RenderedDetailGen.prototype.type="RenderedDetailGen"
RenderedDetailGen.prototype.priority=150
RenderedDetailGen.prototype.blockable=true
RenderedDetailGen.prototype.blocksOther=s
var u={rendered:1,origin:1,pos_world:1,size:1,detail_type:1,seed:1,hexome:1,owner_mcid:1,vd:1}
RenderedDetailGen.prototype.toJSON=function(){var e={}
for(var r in this)if(!u[r])e[r]=this[r]
e.seed=this.detail_type.name
if(this.vd)e.vd=this.vd.data.length+" bytes"
return l.prototype.toJSON.call(e)}
RenderedDetailGen.prototype.dispose=function(){if(this.rendered){this.vd=null
this.rendered=false}}
RenderedDetailGen.prototype.cleanup=function(){if(this.rendered){this.vd=null
this.rendered=false}}
function chunkContainsDetailProp(e,r,a){for(var t=0;t<3;t++)if(e[t]>=a[t]+r.pos[t]+r.size[t]||e[t]+k<=a[t]+r.pos[t])return false
return true}RenderedDetailGen.prototype.genLocal=function(e){var r=e.vd
if(!this.rendered)B(this)
else P(this.vd)
var a=this.pos_world,t=this.size
var i=r.pos_world
var n=i[2]
var o=n+k
var s=q(n,a[2])
var v=z(o,a[2]+t[2])
if(s>=v)return
var l=q(i[0],a[0])
var f=z(i[0]+k,a[0]+t[0])
if(l>=f)return
var u=q(i[1],a[1])
var c=z(i[1]+k,a[1]+t[1])
if(u>=c)return
var _=this.vd.data
var d=r.data
var h=this.vd.props
var p=[]
var E=l-i[0]
for(var g=s;g<v;++g){var m=g-i[2]
var T=m*F
var A=(g-a[2])*this.vd.stride2
for(var S=u;S<c;++S){var I=S-i[1]
var R=T+I*k+E
var O=A+(S-a[1])*this.vd.stride1+l-a[0]
for(var D=l;D<f;++D){var L=_[O]
var y=false
if(L){if(L===H){L=0
r.full=false}if(!d){r.alloc(false)
d=r.data}var w=d[R]
if(w>=W)if(!G(r,w,D-i[0],I,m))p[R]=y=true
if(!y){d[R]=L
if(r.liquid)r.liquid[R]=0}}if(this.vd.liquid&&!y)if(L=this.vd.liquid[O]){P(_[O])
if(L===H)L=0
if(!r.liquid)r.alloc(true)
r.liquid[R]=L}R++
O++}}}var N=x()
if(h)for(var M=0;M<h.length;M++){var b=h[M]
if(chunkContainsDetailProp(i,b,a)){N[0]=a[0]+b.pos[0]-i[0]
N[1]=a[1]+b.pos[1]-i[1]
N[2]=a[2]+b.pos[2]-i[2]
if(!p[(N[2]*k+N[1])*k+N[0]])if(b.prop_underwater){delete(b=C(b)).prop_underwater
U(r,N,b,V)}else U(r,N,b)}}}
function renderedDetailGen(e){return new RenderedDetailGen(e)}},{"../common/globals":46,"../glov/common/util":66,"../glov/common/vmath":68,"./detail_gen_base":13,"./proc_gen":29,"./tiles":41,assert:void 0}],15:[function(e,r,a){"use strict"
a.RUIN_SIMPLE=a.RUIN_FENCES=void 0
a.providerForestedRuin=providerForestedRuin
a.providerRuinedFences=providerRuinedFences
var t=e("../glov/common/rand_fast")
var i=t.randFastCreate
var N=t.randSimpleSpatial
var n=e("../glov/common/util").inherits
var o=e("../glov/common/vmath")
var s=o.ivec3
var M=o.v3sub
var v=o.vec3
var l=e("../common/globals")
var b=l.CHUNK_SIZE
var P=l.CS2
var C=l.TILE_PROP_BASE
var A=e("../common/ids").ITEM_FENCE
var S=e("../common/materials_common").Mat
var f=e("./detail_gen_base")
var u=f.DETAIL_Z0
var c=f.DETAIL_ZOFFS
var _=f.DetailGenBase
var x=f.tryDeleteProp
var I=f.tryPlaceProp
var R=e("./proc_gen_constants").PROP_1x1x2
var d=e("./tiles")
var k=d.TILE_BRICK_STONE
var F=d.TILE_STONE
var G=Math.floor,U=Math.max,B=Math.min,h=Math.round
var p=i()
var E=30
var g=16
function DetailGenRuin(e,r,a){_.call(this)
p.reseed(e)
var t=this.size_x=8+p.range(E-8)
var i=this.size_y=8+p.range(E-8)
this.origin=r.slice(0)
this.boundsAlloc(1)
this.boundsPush(this.bounds_idx,this.origin[0],this.origin[1],this.origin[2]-c,this.origin[0]+t-1,this.origin[1]+i-1,this.origin[2]+g-1)}n(DetailGenRuin,_)
DetailGenRuin.prototype.type="DetailGenRuin"
DetailGenRuin.prototype.priority=90
DetailGenRuin.prototype.blockable=false
var H=s()
DetailGenRuin.prototype.genLocal=function(e){var r=e.vd,a=e.vs
var t=r.data
var i=r.liquid
var n=this.size_x,o=this.size_y,s=this.origin,v=this.seed
var l=a.map
var f=r.pos_world
M(H,f,s)
var u=U(-H[0],0)
var c=B(n-H[0],b)
var _=U(-H[1],0)
var d=B(o-H[1],b)
for(var h=_;h<d;++h){var p=f[1]+h
var E=l[h]
var g=p===s[1]||p===s[1]+o-1
for(var m=u;m<c;++m){var T=f[0]+m
var A=E[m].h
if(!(g||T===s[0]||T===s[0]+n-1))continue
var S=G(3*N(v,T,p,0))
var I=U(A-f[2],0)
var R=B(A+S-f[2],b)
var O=h*b+m+I*P
if(R>I)if(!t){r.alloc()
t=r.data}for(var D=I;D<R;++D,O+=P){var L=f[2]+D-A
var y=t[O]
if(y>=C)if(!x(r,y,m,h,D))continue
var w=F
if(0===L)w=k
t[O]=w
if(i)i[O]=0}}}}
function detailGenRuin(e,r,a){return new DetailGenRuin(e,r,a)}function DetailGenRuinFences(e,r,a){_.call(this)
p.reseed(e)
var t=this.size_x=8+p.range(E-8)
var i=this.size_y=8+p.range(E-8)
this.origin=r.slice(0)
this.boundsAlloc(1)
this.boundsPush(this.bounds_idx,this.origin[0],this.origin[1],this.origin[2]-c,this.origin[0]+t-1,this.origin[1]+i-1,this.origin[2]+g-1)}n(DetailGenRuinFences,_)
DetailGenRuinFences.prototype.type="DetailGenRuinFences"
DetailGenRuinFences.prototype.priority=90
DetailGenRuinFences.prototype.blockable=false
DetailGenRuinFences.prototype.genLocal=function(e){var r=e.vd,a=e.vs
var t=this.size_x,i=this.size_y,n=this.origin,o=this.seed
var s=a.map
var v=r.pos_world
M(H,v,n)
var l=U(-H[0],0)
var f=B(t-H[0],b)
var u=U(-H[1],0)
var c=B(i-H[1],b)
for(var _=u;_<c;++_){var d=v[1]+_
var h=s[_]
var p=d===n[1]||d===n[1]+i-1
for(var E=l;E<f;++E){var g=v[0]+E
var m=h[E].h+1
if(!(p||g===n[0]||g===n[0]+t-1))continue
if(G(12*N(o,g,d,0)))continue
var T=m-v[2]
if(T<b&&T+2>=0){if(!r.data)r.alloc()
I(r,[E,_,T],{id:A,size:R,attr1:S.DARK_WOOD})}}}}
function detailGenRuinFences(e,r,a){return new DetailGenRuinFences(e,r,a)}var m=a.RUIN_SIMPLE={exclusion:null,bounds:[v(0,0,u),v(E,E,g)],factory:detailGenRuin}
var T=a.RUIN_FENCES={exclusion:null,bounds:[v(0,0,u),v(E,E,g)],factory:detailGenRuinFences}
function providerForestedRuin(e){var r=h(e.pos_world[0])
var a=h(e.pos_world[1])
return[{pos:v(r-E/2,a-E/2,0),type:m}]}function providerRuinedFences(e){var r=h(e.pos_world[0])
var a=h(e.pos_world[1])
return[{pos:v(r-E/2,a-E/2,0),type:T}]}},{"../common/globals":46,"../common/ids":47,"../common/materials_common":48,"../glov/common/rand_fast":65,"../glov/common/util":66,"../glov/common/vmath":68,"./detail_gen_base":13,"./proc_gen_constants":31,"./tiles":41}],16:[function(e,r,a){"use strict"
a.YELLOW_FLOWERS=a.WILD_WHEAT=a.WILD_TOMATO=a.WILD_SUGAR_CANE=a.WILD_PUMPKIN=a.WILD_CORN=a.WILD_CARROT=a.WHITE_FLOWERS=a.VALID_PLANT_SEEDS=a.SUNKEN_CHEST=a.RED_MUSHROOMS=a.RED_FLOWERS=a.PURPLE_FLOWERS=a.ORANGE_FLOWERS=a.LUMINESCENT_MUSHROOMS=a.FLOWER_SEEDS=a.FLOWERS=a.BROWN_MUSHROOMS=a.BLUE_FLOWERS=a.ALL_FLOWERS=void 0
var t=e("../glov/common/util").arrayToSet
var i=e("../common/materials_common").Mat
function generateSimpleWeighted(e,r){var a=[]
for(var t=0;t<e.length;t++)for(var i=0;i<r[t];i++)a.push(e[t])
return a}var n=[4,6,25,26,27]
var o=[3,3,1,1,1]
var s=a.BLUE_FLOWERS={name_key:"FLOWERS_BLUE",key:n,weighted:generateSimpleWeighted(n,o)}
var v=a.YELLOW_FLOWERS={name_key:"FLOWERS_YELLOW",key:[1,7]}
var l=[2,3,19,20,21,22,23,24]
var f=[6,6,1,1,1,1,1,1]
var u=a.PURPLE_FLOWERS={name_key:"FLOWERS_PURPLE",key:l,weighted:generateSimpleWeighted(l,f)}
var c=a.RED_FLOWERS={name_key:"FLOWERS_RED",key:[5,8]}
var _=a.ORANGE_FLOWERS={name_key:"FLOWERS_ORANGE",key:[13,14,15,16,17,18]}
var d=a.WHITE_FLOWERS={name_key:"FLOWERS_WHITE",key:[37,38,39,40,41]}
var h=a.RED_MUSHROOMS={name_key:"MUSHROOMS_RED",key:[28,29],attr1:i.RED_MUSHROOM}
var p=a.BROWN_MUSHROOMS={name_key:"MUSHROOMS_BROWN",key:[30,31,32,33],attr1:i.BROWN_MUSHROOM}
var E=a.LUMINESCENT_MUSHROOMS={name_key:"MUSHROOMS_LUMINESCENT",key:[34,35,36],attr1:i.LUMINESCENT_MUSHROOM}
var g=a.FLOWERS=[s,v,u,c,_,d,h,p,E]
a.FLOWER_SEEDS=[s,v,u,c,_,d].map(function(e){return e.key[0]})
a.VALID_PLANT_SEEDS=t(g.map(function(e){return e.key[0]}))
a.WILD_TOMATO=0
a.WILD_CORN=1
a.WILD_PUMPKIN=2
a.WILD_WHEAT=3
a.WILD_CARROT=4
a.WILD_SUGAR_CANE=5
a.SUNKEN_CHEST=1
function getPlantArrayFromTypes(e){var r=[]
for(var a=0;a<e.length;a++){var t=e[a].key
for(var i=0;i<t.length;i++)r.push(t[i])}return r}a.ALL_FLOWERS=getPlantArrayFromTypes([s,v,u,c,_])},{"../common/materials_common":48,"../glov/common/util":66}],17:[function(e,r,c){"use strict"
c.clear_version=c.LIGHT_TORCH=c.LIGHT_SUN=c.LIGHT_FADE_HORIZ=void 0
c.lightCalc=lightCalc
c.lightCalcBakeRules=lightCalcBakeRules
c.lightCalcReset=lightCalcReset
c.torch_table=c.sun_table=void 0
var j=e("assert")
var a=e("../common/globals.js"),X=a.CS2,t=a.CS3,o=a.ID_FACTOR,i=a.ID2
var Z=Math.max,f=Math.min,u=Math.round,_=Math.sqrt
var F=e("./tiles.js").TILE_NON_OPAQUE
var n=e("../common/voxel_data_common.js").ZMAP_UNKNOWN
var d=_(2)
var s=1+o+i
var G=c.LIGHT_FADE_HORIZ=16
var U=23-G
var Q=c.LIGHT_SUN=1
var P=c.LIGHT_TORCH=2
var J=255
var h=3
var $=c.clear_version=0
function emitScaled(e){return J-u((1-e)*J/G)*G}var v
var ee
function lightCalcReset(e,r){v=e
ee=r}var C
function lightCalcBakeRules(e){C=e}function lightAlloc(e,r){j(r)
j(e)
if(!e[r])e[r]=new Uint8Array(t)
return e[r]}var re=new Array(64)
var B=new Array(64)
var l={}
var H=new Array(64)
var W=new Array(64)
var V=[[-1,0,0],[1,0,0],[0,-1,0],[0,1,0],[0,0,-1],[0,0,1]]
var q=[[[-1,-1,0],[-1,1,0],[-1,0,-1],[-1,0,1]],[[1,-1,0],[1,1,0],[1,0,-1],[1,0,1]],[[-1,-1,0],[1,-1,0],[0,-1,-1],[0,-1,1]],[[-1,1,0],[1,1,0],[0,1,-1],[0,1,1]],[[-1,0,-1],[1,0,-1],[0,-1,-1],[0,1,-1]],[[-1,0,1],[1,0,1],[0,-1,1],[0,1,1]]]
function isBorder(e){var r=12303&e
var a=49392&e
var t=200448&e
return!r||!a||!t||8207===r||33008===a||134912===t}function spreadLight(e,r){for(var a=255;a>0;--a){var t=e[a]
if(!t)continue
var i=a-G
var n=a-U
for(var o=0;o<t.length;++o){var s=t[o]
var v=s>>12
var l=4095&s
if(H[v][l]>a)continue
var f=15&l
var u=(240&l)>>4
var c=l>>8
for(var _=0;_<V.length;++_){var d=V[_]
var h=v
var p=f
var E=u
var g=c
if(d[0]){if(16&(p+=d[0])){h+=p>>4
p&=15}}else if(d[1]){if(16&(E+=d[1])){h+=E<0?-4:4
E&=15}}else if(16&(g+=d[2])){h+=g<0?-16:16
g&=15}var m=256*g+16*E+p
var T=B[h][m]
if(T&&T<F)continue
var A=H[h]
if(!A)A=H[h]=lightAlloc(re[h],r)
var S=A[m]
if(i>=S){var I=void 0
if(i===S){var R=q[_]
for(var O=I=0;O<R.length;++O){var D=R[O]
var L=v
var y=f
if(D[0])if(16&(y+=D[0])){L+=y>>4
y&=15}var w=u
if(D[1])if(16&(w+=D[1])){L+=w<0?-4:4
w&=15}var N=c
if(D[2])if(16&(N+=D[2])){L+=N<0?-16:16
N&=15}var M=256*N+16*w+y
var b=H[L]
if(b&&b[M]===a){I=n
break}}}else I=i
if(I)if((A[m]=I)>G){var P=4096*h+m
if(!isBorder(P)){var C=e[I]
if(!C)C=e[I]=[]
C.push(P)}else{var x=W[h]
var k=x[I]
if(!k)k=x[I]=[]
k.push(m)}}}}}}}function sunAttenuationTable(){var e=1/16
var r=[]
for(var a=0;a<16;++a)for(var t=0;t<16;++t){var i=Z(0,J-(t*U+a*G))
if(!i||r[i])continue
var n=i
var o=2/(e*(t*(d-1)+a)+1)-1
o=f(Z(o,0),1)
i=u(255*o)
r[n]=i}r[0]=0
return r}c.sun_table=sunAttenuationTable()
function torchAttenuationTable(e){var r=new Uint8Array(256)
for(var a=0;a<16;++a)for(var t=0;t<16;++t){var i=Z(0,J-(t*U+a*G))
if(!i||r[i])continue
var n=i
var o=t*(d-1)+a
var s=o?1/(_(e)*o):1
var v=.05
var l=(s*s-v)/(1-v)
s=l>0?_(l):0
s=f(Z(s,0),1)
i=u(255*s)
r[n]=i}r[0]=0
return r}c.torch_table=torchAttenuationTable(.075)
var ae=function(){var e=[]
for(var r=-1;r<=1;++r)for(var a=-1;a<=1;++a)for(var t=-1;t<=1;++t){var i=t+1+4*(a+1)+16*(r+1)
var n=[]
if(t>=0)n.push(0)
if(t<=0)n.push(1)
if(a>=0)n.push(2)
if(a<=0)n.push(3)
if(r>=0)n.push(4)
if(r<=0)n.push(5)
e[i]=n}return e}()
var te=[-1,1,-4,4,-16,16]
var O=[[0,1,0,16,0,16],[15,16,0,16,0,16],[0,16,0,1,0,16],[0,16,15,16,0,16],[0,16,0,16,0,1],[0,16,0,16,15,16]]
var ie=new Int16Array(X)
ie.fill(n)
function reinitEmitters(e,r,a,t,i,n,o,s){var v=O[e]
var l=v[0]
var f=v[1]
var u=v[2]
var c=v[3]
var _=v[4]
var d=v[5]
for(var h=_;h<d;++h){var p=!t&&!h||2===t&&15===h
for(var E=u;E<c;++E){var g=h*X+16*E+l
var m=p||!a&&!E||2===a&&15===E
for(var T=l;T<f;++T,++g){var A=n[g]
if(A>U)if(m||!r&&!T||2===r&&15===T){var S=s[A]
if(!S)S=s[A]=[]
if(-1===S.indexOf(g))S.push(g)}else{var I=i+g
var R=o[A]
if(!R)R=o[A]=[]
if(-1===R.indexOf(I))R.push(I)}}}}}function lightSunInit(e,r,a,t,i,n){var o=i.light_sun
var s=4096*t
if(i.light_need_init&Q){if(o)o.fill(0)
i.sun_clear_version=$
i.light_need_init&=~Q
i.light_sent=false
var v=n[J]
if(!v)v=n[J]=[]
var l=[]
var f=ee[i.vsid]
f=f&&f.data||ie
var u=i.worldZ()
var c=u+15
var _=0
var d
for(var h=0;h<16;++h){var p=16*h+3840
var E=!h&&!r||15===h&&2===r
var g=h&&h<15
for(var m=0;m<16;++m,++_){var T=f[_]
var A=E||!m&&!e||15===m&&2===e
var S=g&&m&&m<15
j(void 0!==T)
if(T>=c)continue
if(S){var I=f[_-16]
var R=f[_-1]
var O=f[_+1]
var D=f[_+16]
d=Z(I,R,O,D)-1}else d=Infinity
if(!o)o=lightAlloc(i,"light_sun")
var L=Z(u-1,T)
var y=m+p
for(var w=c;w>L;y-=X,--w){o[y]=J
if(w>d)continue
if(!(A||!a&&y<X||2===a&&y>=3840)){var N=s+y
v.push(N)}else l.push(y)}}}if(l.length)i.emitters_sun[J]=l
for(var M=0;M<i.sun_emit_version.length;++M)i.sun_emit_version[M]=$
return}if(!o){for(var b=0;b<i.sun_emit_version.length;++b)i.sun_emit_version[b]=$
return}var P=i.emitters_sun
var C=false
for(var x in P){C=true
break}if(C){var k={}
for(var F in P){var G=P[F]
var U=n[F=Number(F)]
if(!U)U=n[F]=[]
var B=[]
for(var H=0;H<G.length;++H){var W=s+G[H]
if(isBorder(W))B.push(G[H])
else U.push(W)}if(B.length)k[F]=B}P=i.emitters_sun=k}var V=ae[t]
for(var q=0;q<V.length;++q){var z=V[q]
var Y=t+te[z]
var K=re[Y]
j(K)
if(K.light_need_init&Q||K.sun_clear_version>i.sun_emit_version[z]){reinitEmitters(z,e,r,a,s,o,n,P)
i.sun_emit_version[z]=$
i.light_sent=false}}}function lightTorchInit(e,r,a,t,i,n){var o=i.light_torch
var s=i.baked_props
var v=4096*t
if(i.light_need_init&P){if(o)o.fill(0)
i.torch_clear_version=$
i.light_need_init&=~P
i.light_sent=false
if(s)for(var l in s){var f=s[l].key
if(!f)continue
if(!C[f])j(0,"lightTorchInit got prop with unknown baked key "+f)
var u=C[f].emit
if(u){var c=emitScaled(u)
l=Number(l)
if(!o)o=lightAlloc(i,"light_torch")
o[l]=c
var _=v+l
if(!isBorder(_)){var d=n[c]
if(!d)d=n[c]=[]
d.push(_)}else{var h=i.emitters_torch[c]
if(!h)h=i.emitters_torch[c]=[]
h.push(l)}}}for(var p=0;p<i.torch_emit_version.length;++p)i.torch_emit_version[p]=$
return}if(!o){for(var E=0;E<i.torch_emit_version.length;++E)i.torch_emit_version[E]=$
return}var g=i.emitters_torch
var m=false
for(var T in g){m=true
break}if(m){var A={}
for(var S in g){var I=g[S]
var R=n[S=Number(S)]
if(!R)R=n[S]=[]
var O=[]
for(var D=0;D<I.length;++D){var L=v+I[D]
if(isBorder(L))O.push(I[D])
else R.push(L)}if(O.length)A[S]=O}g=i.emitters_torch=A}var y=ae[t]
for(var w=0;w<y.length;++w){var N=y[w]
var M=t+te[N]
var b=re[M]
j(b)
if(b.light_need_init&P||b.torch_clear_version>i.torch_emit_version[N]){reinitEmitters(N,e,r,a,v,o,n,g)
i.torch_emit_version[N]=$
i.light_sent=false}}}function getNeighbors(e){for(var r=0;r<h;++r)for(var a=0;a<h;++a){var t=4*(4*r+a)
for(var i=0;i<h;++i,++t){var n=v[e+(r*o+a)*o+i-s]
j(n)
re[t]=n
B[t]=n.data||l}}}function lightCalc(e){if(e.full)return
c.clear_version=++$
getNeighbors(e.chunk_id)
var r=[]
for(var a=0;a<h;++a)for(var t=0;t<h;++t){var i=4*(4*a+t)
for(var n=0;n<h;++n,++i){var o=re[i]
lightSunInit(n,t,a,i,o,r)
H[i]=o.light_sun
W[i]=o.emitters_sun}}if(r.length)spreadLight(r,"light_sun")
r=[]
for(var s=0;s<h;++s)for(var v=0;v<h;++v){var l=4*(4*s+v)
for(var f=0;f<h;++f,++l){var u=re[l]
lightTorchInit(f,v,s,l,u,r)
H[l]=u.light_torch
W[l]=u.emitters_torch}}if(r.length)spreadLight(r,"light_torch")}},{"../common/globals.js":46,"../common/voxel_data_common.js":50,"./tiles.js":41,assert:void 0}],18:[function(e,r,a){"use strict"
a.ptLineDistSq=ptLineDistSq
a.ptLineDistSqBBV=ptLineDistSqBBV
a.v2distSqBV=v2distSqBV
var s=e("assert")
var t=e("../glov/common/vmath.js"),i=t.vec2,o=t.v2addScale,v=t.v2distSq,l=t.v2lengthSq,f=t.v2set,u=t.v2sub
var c=i()
function ptLineDistSq(e,r,a,t){u(c,a,r)
var i=l(c)
s(i>0)
var n=((t[0]-r[0])*c[0]+(t[1]-r[1])*c[1])/i
if(n<0)f(e,0,v(t,r))
else if(n>1)f(e,1,v(t,a))
else{o(c,r,c,n)
f(e,n,v(t,c))}return e}function v2distSqBV(e,r,a){return(e[r+0]-a[0])*(e[r+0]-a[0])+(e[r+1]-a[1])*(e[r+1]-a[1])}function ptLineDistSqBBV(e,r,a,t,i){c[0]=r[t]-r[a]
c[1]=r[t+1]-r[a+1]
var n=l(c)
s(n>0)
var o=((i[0]-r[a])*c[0]+(i[1]-r[a+1])*c[1])/n
if(o<0)f(e,0,v2distSqBV(r,a,i))
else if(o>1)f(e,1,v2distSqBV(r,t,i))
else{c[0]=r[a]+c[0]*o
c[1]=r[a+1]+c[1]*o
f(e,o,v(i,c))}return e}},{"../glov/common/vmath.js":68,assert:void 0}],19:[function(e,r,a){"use strict"
a.intersect=intersect
a.lineLineDist=lineLineDist
a.pointLineDist=pointLineDist
a.ptLineDist3DSq=ptLineDist3DSq
a.ptLineDist3DSqBBV=ptLineDist3DSqBBV
a.ptLineNearestBBV=ptLineNearestBBV
a.v3distSqBV=v3distSqBV
var s=e("assert")
var v=Math.sqrt
var t=e("../glov/common/vmath.js"),c=t.vec3,l=t.v2set,f=t.v3addScale,u=t.v3copy,_=t.v3cross,d=t.v3determinant,h=t.v3distSq,p=t.v3lengthSq,E=t.v3sub,g=t.v3div,m=t.v4set,T=t.unit_vec
var A=1e-7
var S=c()
var I=c()
var R=c()
var O=c()
var D=c()
function lineLineDist(e,r,a,t,i){_(S,a,i)
var n=p(S)
if(n<A)return 0
E(I,t,r)
var o=d(I,i,S)
var s=d(I,a,S)/n
f(R,r,a,o/n)
f(O,t,i,s)
E(D,O,R)
u(e,R)
return v(p(D))}var i=c()
function pointLineDist(e,r,a){return v(p(_(S,r,E(i,e,a))))}function intersect(e,r,a){var t
var i
var n
var o
var s=c()
n=c(a[0],a[1],a[2])
o=c(a[0]+1,a[1]+1,a[2]+1)
t=(n[0]-e[0])/r[0]
i=(o[0]-e[0])/r[0]
g(s,T,r)
if(t>i)if(s[0]>=0){t=(n[0]-e[0])*s[0]
i=(o[0]-e[0])*s[0]}else{t=(o[0]-e[0])*s[0]
i=(n[0]-e[0])*s[0]}var v=(n[1]-e[1])/r[1]
var l=(o[1]-e[1])/r[1]
if(v>l)if(s[1]>=0){v=(n[1]-e[1])*s[1]
l=(o[1]-e[1])*s[1]}else{v=(o[1]-e[1])*s[1]
l=(n[1]-e[1])*s[1]}if(t>l||v>i)return false
if(v>t)t=v
if(l<i)i=l
var f=(n[2]-e[2])/r[2]
var u=(o[2]-e[2])/r[2]
if(f>u)if(s[2]>=0){f=(n[2]-e[2])*s[2]
u=(o[2]-e[2])*s[2]}else{f=(o[2]-e[2])*s[2]
u=(n[2]-e[2])*s[2]}if(t>u||f>i)return false
if(f>t)t=f
if(u<i)i=u
return i}var L=c()
function ptLineDist3DSq(e,r,a,t){E(L,a,r)
var i=p(L)
s(i>0)
var n=((t[0]-r[0])*L[0]+(t[1]-r[1])*L[1]+(t[2]-r[2])*L[2])/i
if(n<0)l(e,0,h(t,r))
else if(n>1)l(e,1,h(t,a))
else{f(L,r,L,n)
l(e,n,h(t,L))}return e}function v3distSqBV(e,r,a){return(e[r+0]-a[0])*(e[r+0]-a[0])+(e[r+1]-a[1])*(e[r+1]-a[1])+(e[r+2]-a[2])*(e[r+2]-a[2])}function ptLineDist3DSqBBV(e,r,a,t,i){L[0]=r[t+0]-r[a+0]
L[1]=r[t+1]-r[a+1]
L[2]=r[t+2]-r[a+2]
var n=p(L)
s(n>0)
var o=((i[0]-r[a+0])*L[0]+(i[1]-r[a+1])*L[1]+(i[2]-r[a+2])*L[2])/n
if(o<0)l(e,0,v3distSqBV(r,a,i))
else if(o>1)l(e,1,v3distSqBV(r,t,i))
else{L[0]=r[a+0]+L[0]*o
L[1]=r[a+1]+L[1]*o
L[2]=r[a+2]+L[2]*o
l(e,o,h(i,L))}return e}function ptLineNearestBBV(e,r,a,t,i){L[0]=r[t+0]-r[a+0]
L[1]=r[t+1]-r[a+1]
L[2]=r[t+2]-r[a+2]
var n=p(L)
s(n>0)
var o=((i[0]-r[a+0])*L[0]+(i[1]-r[a+1])*L[1]+(i[2]-r[a+2])*L[2])/n
if(o<0)m(e,r[a],r[a+1],r[a+2],0)
else if(o>1)m(e,r[t],r[t+1],r[t+2],1)
else{e[0]=r[a+0]+L[0]*o
e[1]=r[a+1]+L[1]*o
e[2]=r[a+2]+L[2]*o
e[3]=o}return e}},{"../glov/common/vmath.js":68,assert:void 0}],20:[function(e,r,a){"use strict"
a.VERT_SIZE=void 0
a.lodGen=lodGen
var I=a.VERT_SIZE=12
var R=e("assert")
var O=e("../glov/common/util").lerp
var t=e("../glov/common/vmath")
var D=t.v2set
var L=t.v3cross
var y=t.v3iAdd
var w=t.v3iNormalize
var i=t.vec2
var n=t.vec3
var o=e("../common/globals")
var N=o.CHUNK_SIZE
var M=o.ID_FACTOR
var s=e("./proc_gen_biomes")
var b=s.getVSElevAndTile
var P=s.RFLOW_UNDERWATER
var C=e("./proc_gen_hydro").hydroChunkInitRange
var v=e("./tiles")
var x=v.liquid_colors
var k=v.tile_colors
var F=Math.ceil,G=Math.floor,U=Math.max,B=Math.min
var H=64
var W=(H+1)*(H+1)
var V=H+3
var q=new Float32Array(V*V)
var z=new Array(V*V)
var Y=new Uint8Array(V*V*3)
var K=n()
var j=n()
var X=i()
var Z=[n(N,0,0),n(0,N,0),n(-N,0,0),n(0,-N,0)]
function lodGen(e,r){var a=new Uint8Array(W*I)
var t=new Uint32Array(F(W/32))
var i=e[1]*H*M+e[0]*H
var n=e[0]*H*N
var o=e[1]*H*N
D(X,n,o)
C(X,H*N)
var s=0
var v=Infinity
var l=-Infinity
for(var f=-1;f<=H+1;++f){X[1]=o+f*N+N/2
for(var u=-1;u<=H+1;++u){X[0]=n+u*N+N/2
var c=b(i+u+f*M,X)
if(c.tint){Y[3*s]=255*c.tint[0]
Y[3*s+1]=255*c.tint[1]
Y[3*s+2]=255*c.tint[2]}z[s]=c
var _=G(c.elev)
v=B(v,_)
l=U(l,_)
q[s++]=_}}R.equal(s,q.length)
v-=G((65535-(l-v))/2)
function calcNormal(e){var r=q[e]
Z[0][2]=q[e+1]-r
Z[1][2]=q[e+V]-r
Z[2][2]=q[e-1]-r
Z[3][2]=q[e-V]-r
L(K,Z[0],Z[1])
y(K,L(j,Z[1],Z[2]))
y(K,L(j,Z[2],Z[3]))
y(K,L(j,Z[3],Z[0]))
w(K)}var d=s=0
for(var h=0;h<=H;++h){var p=(h+1)*V+1
for(var E=0;E<=H;++E){a[s++]=E
a[s++]=h
var g=q[p]-v
a[s++]=255&g
a[s++]=g>>8
var m=z[p]
if(m.tint){a[s++]=Y[3*p]
a[s++]=Y[3*p+1]
a[s++]=Y[3*p+2]}else{var T=k[m.tile]||k.def
a[s++]=T[0]
a[s++]=T[1]
a[s++]=T[2]}var A=x[m.liquid]
if(A){var S=B(m.rflow_amt/4,1)
a[s-3]=O(S,a[s-3],A[0])
a[s-2]=O(S,a[s-2],A[1])
a[s-1]=O(S,a[s-1],A[2])}a[s++]=255
calcNormal(p)
a[s++]=127.5*K[0]+127.5
a[s++]=127.5*K[1]+127.5
a[s++]=127.5*K[2]+127.5
a[s++]=0;++p
if(m.rflow_amt===P)t[d>>5]|=1<<(31&d);++d}}R.equal(s,a.length)
return{pos:e,min_elev:v,generation:r,verts:a,is_water:t}}},{"../common/globals":46,"../glov/common/util":66,"../glov/common/vmath":68,"./proc_gen_biomes":30,"./proc_gen_hydro":33,"./tiles":41,assert:void 0}],21:[function(e,r,a){"use strict"
a.startup=startup
var l=e("./continent").continentHandleData
var f=e("./lods_shared").lodGen
var u=e("./proc_gen").handleHexomeChoices
var c=e("./proc_gen_hydro").setLODMode
var t=e("./task_sched_worker").addHandler
function handleLodGen(e,r){c()
var a=e.pos,t=e.generation,i=e.hexome_choices,n=e.continents
if(i)u(i)
if(n)l(n)
var o=f(a,t)
var s=o.verts,v=o.is_water
r(o,[s.buffer,v.buffer])}function startup(){t("lod_gen",handleLodGen)}},{"./continent":10,"./lods_shared":20,"./proc_gen":29,"./proc_gen_hydro":33,"./task_sched_worker":40}],22:[function(e,r,a){"use strict"
a.STAMINA_BY_MATERIAL_CLASS=a.STAMINA_BY_MATERIAL=a.MaterialClass=a.METAL_TIERS=a.MATERIAL_UNLIMITED_SPECIAL=a.MATERIAL_TO_MINE_STONE_TIER=a.MATERIAL_TO_MINE_MATERIAL=a.MATERIAL_TOOL_DIG_RATE=a.MATERIAL_TIER=a.MATERIAL_SOUND=a.MATERIAL_NAME=a.MATERIAL_MAX_STONE_TIER=a.MATERIAL_INGOT_SCALE=a.MATERIAL_DURABILITY_FACTOR=a.MATERIAL_DURABILITY_COST=a.MATERIAL_DIG_RATE=a.MATERIAL_CODE_NAME=a.MATERIAL_CLASS_SOUND=a.MATERIAL_CLASS_NAME=a.MATERIAL_CLASS_ADJ=a.MATERIAL_CLASS=a.MATERIAL2_STAMINA_FACTOR=a.MATERIAL2_DURABILITY_FACTOR=a.LAST_LOCALIZED_MATERIAL_CLASS=a.IS_ALLOY=a.INV_MATERIAL_TIER=a.INV_MATERIAL_NAME=a.CRAFT_CLASS_TO_MATERIAL_CLASS=a.CRAFT_CLASS_NAME=a.CRAFT_CLASS_ICON=a.CRAFT_CLASS_DESC=a.ALLOYS=void 0
var t,i,n,o,s,v,l,f,u,c,_,d,h,p
var E=e("assert")
var g=e("../common/ids")
var m=g.INV_ITEM_NAME
var T=g.TYPE_BLOCK
var A=g.TYPE_ITEM
var S=e("../common/materials_common")
var I=S.CraftClass
var R=S.Mat
var O=e("./tiles_const").TILES
var D=a.MaterialClass=function(e){e[e["NONE"]=0]="NONE"
e[e["WOOD"]=1]="WOOD"
e[e["STONE"]=2]="STONE"
e[e["DIRT"]=3]="DIRT"
e[e["METAL"]=4]="METAL"
e[e["INGREDIENT"]=5]="INGREDIENT"
e[e["COLOR"]=6]="COLOR"
return e}({})
a.LAST_LOCALIZED_MATERIAL_CLASS=D.METAL
a.MATERIAL_CLASS_NAME=[]
a.MATERIAL_CLASS_ADJ=[]
a.MATERIAL_SOUND=((t={})[R.COAL]="_coal",t)
a.MATERIAL_CLASS_SOUND=((i={})[D.NONE]="_dirt",i[D.WOOD]="_wood",i[D.STONE]="_stone",i[D.DIRT]="_dirt",i[D.METAL]="_metal",i)
a.CRAFT_CLASS_NAME=[]
a.CRAFT_CLASS_DESC=[]
var L=a.CRAFT_CLASS_TO_MATERIAL_CLASS={}
L[I.WOOD_RAW]=D.WOOD
L[I.STONE_RAW]=D.STONE
a.CRAFT_CLASS_ICON=((n={})[I.WOOD_RAW]=[T,O.WOOD],n[I.WOOD_PLANK]=[T,O.PLANKS_WOOD],n[I.BRICK]=[T,O.BRICK_STONE],n[I.STONE_RAW]=[T,O.STONE],n[I.FUEL]=[A,m.ITEM_COAL],n[I.SCALED_INGOT]=[A,m.ITEM_INGOT],n[I.GRINDABLE]=[A,m.ITEM_WHEAT],n[I.BAKED_FOOD]=[A,m.ITEM_PIE,R.PUMPKIN],n[I.FARMING_SEED]=[A,m.ITEM_SEEDS_WHEAT],n[I.INGREDIENT]=[A,m.ITEM_TOMATO],n[I.REPAIRABLE]=["ui_util","GATHERING_TOOLS"],n[I.CEREAL_GRAIN]=[A,m.ITEM_WHEAT],n[I.VEGETABLE]=[A,m.ITEM_CARROT],n[I.PIE_FILLING]=[A,m.ITEM_PUMPKIN],n[I.SEAFOOD]=[A,m.ITEM_STARFISH_PILE],n[I.SANDWICH_FILLING]=[A,m.ITEM_ROAST_VEGETABLES,R.ANY],n[I.PAINT_COLOR]=[A,m.ITEM_BERRY,R.RED_BERRY],n[I.ROD_WOOD]=[A,m.ITEM_ROD,R.WOOD],n[I.ROD_METAL]=[A,m.ITEM_ROD,R.IRON],n)
var y=((o={})[R.NONE]={tier:0,dur:0,mc:D.NONE},o[R.ANY]={tier:1,dur:0,mc:D.NONE},o[R.LEAF]={tier:1,dur:1,mc:D.WOOD},o[R.LIGHT_WOOD]={tier:2,dur:2,mc:D.WOOD},o[R.WOOD]={tier:3,dur:3,mc:D.WOOD},o[R.RED_WOOD]={tier:4,dur:3,mc:D.WOOD},o[R.DARK_WOOD]={tier:5,dur:4,mc:D.WOOD},o[R.FLINT]={tier:1,dur:1,mc:D.STONE},o[R.ROCK]={tier:2,dur:1,mc:D.STONE},o[R.STONE]={tier:3,dur:1,mc:D.STONE},o[R.CORAL]={tier:4,dur:1,mc:D.STONE},o[R.FANCY_STONE]={tier:5,dur:1,mc:D.STONE},o[R.UNUSED_STONE]={tier:6,dur:1,mc:D.STONE},o[R.SAND]={tier:1,dur:1,mc:D.DIRT},o[R.DIRT]={tier:2,dur:1,mc:D.DIRT},o[R.MUTTAL]={tier:1,dur:1,mc:D.METAL},o[R.COAL]={tier:2,dur:5,mc:D.METAL},o[R.COPPER]={tier:3,dur:10,mc:D.METAL},o[R.TIN]={tier:4,dur:5,mc:D.METAL},o[R.BRONZE]={tier:5,dur:15,mc:D.METAL},o[R.IRON]={tier:6,dur:10,mc:D.METAL},o[R.SILVER]={tier:7,dur:5,mc:D.METAL},o[R.EMBERYLLIUM]={tier:8,dur:10,mc:D.METAL},o[R.GOLD]={tier:9,dur:5,mc:D.METAL},o[R.BRIGHTSTEEL]={tier:10,dur:15,mc:D.METAL},o[R.COBALT]={tier:11,dur:10,mc:D.METAL},o[R.MYTHRIL]={tier:12,dur:10,mc:D.METAL},o[R.AETHERSTONE]={tier:13,dur:15,mc:D.METAL},o[R.AETHERSTEEL]={tier:14,dur:15,mc:D.METAL},o[R.REGULAR]={tier:15,dur:1,mc:D.METAL},o[R.FAST]={tier:16,dur:1,mc:D.METAL},o[R.SUPER]={tier:17,dur:1,mc:D.METAL},o[R.ANY_INGREDIENT]={tier:1,dur:1,mc:D.INGREDIENT},o[R.TOMATO]={tier:2,dur:1,mc:D.INGREDIENT},o[R.PUMPKIN]={tier:3,dur:1,mc:D.INGREDIENT},o[R.CARROT]={tier:4,dur:1,mc:D.INGREDIENT},o[R.RED_BERRY]={tier:5,dur:1,mc:D.INGREDIENT},o[R.BLUE_BERRY]={tier:6,dur:1,mc:D.INGREDIENT},o[R.YELLOW_BERRY]={tier:7,dur:1,mc:D.INGREDIENT},o[R.LABEL]={tier:8,dur:1,mc:D.INGREDIENT},o[R.HOT]={tier:9,dur:1,mc:D.INGREDIENT},o[R.PUNGENT]={tier:10,dur:1,mc:D.INGREDIENT},o[R.SAVORY]={tier:11,dur:1,mc:D.INGREDIENT},o[R.BREAD]={tier:12,dur:1,mc:D.INGREDIENT},o[R.BROWN_MUSHROOM]={tier:13,dur:1,mc:D.INGREDIENT},o[R.LUMINESCENT_MUSHROOM]={tier:14,dur:1,mc:D.INGREDIENT},o[R.RED_MUSHROOM]={tier:15,dur:1,mc:D.INGREDIENT},o[R.CORN]={tier:16,dur:1,mc:D.INGREDIENT},o[R.CORAL_MUSHROOM]={tier:17,dur:1,mc:D.INGREDIENT},o[R.STARFISH]={tier:18,dur:1,mc:D.INGREDIENT},o[R.ANEMONE]={tier:19,dur:1,mc:D.INGREDIENT},o[R.MINT_ALGAE]={tier:20,dur:1,mc:D.INGREDIENT},o[R.JADE_ALGAE]={tier:21,dur:1,mc:D.INGREDIENT},o[R.BUBBLEGUM_ALGAE]={tier:22,dur:1,mc:D.INGREDIENT},o[R.INDIGO_ALGAE]={tier:23,dur:1,mc:D.INGREDIENT},o[R.ULTRAMARINE_ALGAE]={tier:24,dur:1,mc:D.INGREDIENT},o[R.RUBY_CACTORB]={tier:25,dur:1,mc:D.INGREDIENT},o[R.KYANITE_CACTORB]={tier:26,dur:1,mc:D.INGREDIENT},o[R.LIZARDITE_CACTINY]={tier:27,dur:1,mc:D.INGREDIENT},o[R.AMETHYST_CACTINY]={tier:28,dur:1,mc:D.INGREDIENT},o[R.CORAL_POWDER]={tier:29,dur:1,mc:D.INGREDIENT},o[R.SUGAR]={tier:30,dur:1,mc:D.INGREDIENT},o[R.FLOUR]={tier:31,dur:1,mc:D.INGREDIENT},o[R.RED]={tier:1,dur:1,mc:D.COLOR},o[R.ORANGE]={tier:2,dur:1,mc:D.COLOR},o[R.YELLOW]={tier:3,dur:1,mc:D.COLOR},o[R.GREEN]={tier:4,dur:1,mc:D.COLOR},o[R.BLUE]={tier:5,dur:1,mc:D.COLOR},o[R.PURPLE]={tier:6,dur:1,mc:D.COLOR},o)
var w=a.MATERIAL_CLASS={}
var N=a.MATERIAL_TIER={}
var M=a.INV_MATERIAL_TIER={}
var b=a.MATERIAL_DURABILITY_COST={}
var P=a.INV_MATERIAL_NAME={}
var C=a.MATERIAL_CODE_NAME={}
a.MATERIAL_NAME={};(function(){var e=0
var r=D[e]
var a={}
while("string"===typeof r){M[e]={}
a[e]={}
r=D[++e]}for(var t in y){var i=Number(t)
var n=y[i],o=n.mc,s=n.tier,v=n.dur
if(a[w[i]=o][s])E(false,"Duplicate Material tier for same MaterialClass")
a[o][s]=true
N[i]=s
M[o][s]=i
b[i]=v
P[R[i]]=i
C[i]=R[i]}})()
a.ALLOYS=((f={})[R.COPPER]=((s={})[R.TIN]=R.BRONZE,s),f[R.IRON]=((v={})[R.GOLD]=R.BRIGHTSTEEL,v),f[R.MYTHRIL]=((l={})[R.AETHERSTONE]=R.AETHERSTEEL,l),f)
a.IS_ALLOY=((u={})[R.BRONZE]=true,u[R.BRIGHTSTEEL]=true,u[R.AETHERSTEEL]=true,u[R.MUTTAL]=true,u)
var x=((c={})[R.LEAF]=.25,c[R.LIGHT_WOOD]=1.8,c[R.WOOD]=2,c[R.RED_WOOD]=2,c[R.DARK_WOOD]=2.5,c)
var k=a.MATERIAL_DIG_RATE={};(function(){for(var e in x){var r=e
k[r]=1/x[r]}})()
var F=((_={})[R.LIGHT_WOOD]={st:0,mt:0,dr:0,td:.9,td2:.9,ts2:.7,it:0},_[R.WOOD]={st:0,mt:0,dr:0,td:1,td2:1,ts2:1,it:0},_[R.RED_WOOD]={st:0,mt:0,dr:0,td:1.1,td2:1.1,ts2:1,it:0},_[R.DARK_WOOD]={st:0,mt:0,dr:0,td:1.2,td2:1.2,ts2:1.1,it:0},_[R.MUTTAL]={st:0,mt:R.COAL,dr:.25,td:.1,td2:.1,ts2:1,it:1},_[R.FLINT]={st:0,mt:R.COAL,dr:.25,td:0,td2:0,ts2:1,it:0},_[R.STONE]={st:0,mt:R.COPPER,dr:.4,td:.3,td2:0,ts2:1,it:0},_[R.COPPER]={st:1,mt:R.TIN,dr:.7,td:.6,td2:1,ts2:1.2,it:1},_[R.TIN]={st:1,mt:R.TIN,dr:.33,td:.1,td2:1,ts2:1,it:1},_[R.BRONZE]={st:2,mt:R.IRON,dr:1,td:1.4,td2:1.3,ts2:1.2,it:1},_[R.IRON]={st:3,mt:R.EMBERYLLIUM,dr:1.25,td:1,td2:1.32,ts2:1.2,it:2},_[R.SILVER]={st:4,mt:R.EMBERYLLIUM,dr:.5,td:.2,td2:1,ts2:1.1,it:2},_[R.EMBERYLLIUM]={st:4,mt:R.GOLD,dr:1.5,td:1.7,td2:1.34,ts2:1.2,it:4},_[R.GOLD]={st:2,mt:R.GOLD,dr:.5,td:.2,td2:1,ts2:1.1,it:4},_[R.BRIGHTSTEEL]={st:5,mt:R.COBALT,dr:2,td:2.2,td2:1.36,ts2:1.1,it:4},_[R.COBALT]={st:6,mt:R.MYTHRIL,dr:3,td:1.9,td2:1,ts2:1.1,it:8},_[R.MYTHRIL]={st:7,mt:R.AETHERSTEEL,dr:4,td:2,td2:1.2,ts2:1,it:16},_[R.AETHERSTONE]={st:4,mt:R.AETHERSTONE,dr:.5,td:.2,td2:1,ts2:1.2,it:16},_[R.AETHERSTEEL]={st:8,mt:R.AETHERSTEEL,dr:5,td:2.5,td2:1.4,ts2:1,it:16},_[R.REGULAR]={st:9,mt:R.AETHERSTEEL,dr:1,td:1,td2:0,ts2:1,it:0},_[R.FAST]={st:9,mt:R.AETHERSTEEL,dr:4,td:1,td2:0,ts2:1,it:0},_[R.SUPER]={st:9,mt:R.AETHERSTEEL,dr:10,td:1,td2:0,ts2:1,it:0},_)
var G=a.MATERIAL_MAX_STONE_TIER={}
var U=a.MATERIAL_TO_MINE_STONE_TIER={}
var B=a.METAL_TIERS={}
var H=a.MATERIAL_TO_MINE_MATERIAL={}
var W=a.MATERIAL_TOOL_DIG_RATE=[]
var V=a.MATERIAL_DURABILITY_FACTOR={}
var q=a.MATERIAL2_DURABILITY_FACTOR={}
var z=a.MATERIAL2_STAMINA_FACTOR={}
var Y=a.MATERIAL_INGOT_SCALE={}
a.MATERIAL_UNLIMITED_SPECIAL=((d={})[R.REGULAR]=true,d[R.FAST]=true,d[R.SUPER]=true,d);(function(){for(var e in F){var r=Number(e)
var a=F[r],t=a.st,i=a.mt,n=a.dr,o=a.td,s=a.td2,v=a.ts2,l=a.it
G[r]=t
E(t<=9)
if(9!==t&&(!U[t]||U[t]>r))U[t]=r
if(i){var f=N[i]
B[r]=f
for(var u=1;u<=f;++u){var c=M[D.METAL][u]
if(c&&c!==r&&(!H[c]||f<B[H[c]]))H[c]=r}}else B[r]=-1
W[r]=n
V[r]=o
q[r]=s
z[r]=v
Y[r]=l}})()
a.STAMINA_BY_MATERIAL_CLASS=((h={})[D.NONE]=0,h[D.WOOD]=100,h[D.STONE]=20,h[D.DIRT]=40,h[D.METAL]=120,h[D.INGREDIENT]=20,h[D.COLOR]=20,h)
a.STAMINA_BY_MATERIAL=((p={})[R.LEAF]=20,p)},{"../common/ids":47,"../common/materials_common":48,"./tiles_const":42,assert:void 0}],23:[function(e,r,a){"use strict"
a.M_WALL=a.M_TREASURE=a.M_TORCH=a.M_OPEN=a.M_LEAF=a.M_INTERIOR=a.M_DOOR=void 0
a.mazeGen=mazeGen
var y=e("assert")
var h=Math.abs,w=Math.max,N=Math.min,M=Math.round
var t=e("../glov/common/rand_alea.js").randCreate
var i=e("../glov/common/util.js"),b=i.clamp,p=i.ridx,E=i.sign
a.M_OPEN=0
var P=a.M_WALL=1
var C=a.M_LEAF=2
var g=a.M_TREASURE=3
var x=a.M_INTERIOR=4
var k=a.M_TORCH=5
var F=a.M_DOOR=6
var G=t(1)
function mazeGen(e){var I=e.w,r=e.h,A=e.min_dim,R=e.door_w,S=e.r1,a=e.treasure,t=e.treasure_size,i=e.seed
var O=new Uint8Array(I*r)
var n=0
G.reseed(i)
function paintDepth(e,r,a){var t=r<<4
var i=a.rooms,n=a.x,o=a.y
y(i)
for(var s=0;s<R;++s)for(var v=0;v<R;++v){var l=n+s+(o+v)*I
if(O[l]===F)O[l]|=t}t=e<<4
var f=[]
for(var u=0;u<i.length;++u){var c=i[u]
if(void 0!==c.depth)continue
c.depth=e
var _=c.x0,d=c.y0,h=c.x1,p=c.y1,E=c.doors
for(var g=0;g<E.length;++g)f.push(E[g])
for(var m=_;m<=h;++m)for(var T=d;T<=p;++T)O[m+T*I]|=t}for(var A=0;A<f.length;++A){var S=b(e+G.range(3)-1,0,15)
paintDepth(S,w(S,e),f[A])}}function line(e,r,a,t,i){y(i)
var n=E(a-e)
var o=E(t-r)
y(h(n)+h(o)<=1)
O[e+r*I]=i
while(e!==a||r!==t)O[(e+=n)+(r+=o)*I]=i}function drawRect(e,r,a,t,i){for(var n=e;n<=a;++n)for(var o=r;o<=t;++o)O[n+o*I]=i}var D=[]
function doorAt(e,r,a){n=w(n,e)
for(var t=0;t<e;++t)if(r>=D[t].x&&r<D[t].x+R&&a>=D[t].y&&a<D[t].y+R)return true
return false}var L=[]
function divide(e,r,a,t,i){var n=t-r
var o=i-a
var s=.25+S
do{if(w(n,o)<2*A+1)break
if(N(n,o)<=A)break
var v=(2*G.range(2)-1)*s
s++
if(n>o){var l=r+M((n-R)/2+v)
if(l<r+A||l>t-A)break
if(doorAt(e,l,a-1)||doorAt(e,l,i+1))continue
var f=a+G.range(o-R)
if(f>a)line(l,a,l,f-1,P)
if(f<=i-R)line(l,f+R,l,i,P)
D[e]={x:l,y:f}
line(l,f,l,f+R-1,F)
divide(e+1,r,a,l-1,i)
divide(e+1,l+1,a,t,i)}else{var u=a+M((o-1)/2+v)
if(u<a+A||u>i-A)break
if(doorAt(e,r-1,u)||doorAt(e,t+1,u))continue
var c=r+G.range(n-R)
if(c>r)line(r,u,c-1,u,P)
if(c<=t-R)line(c+R,u,t,u,P)
D[e]={x:c,y:u}
line(c,u,c+R-1,u,F)
divide(e+1,r,a,t,u-1)
divide(e+1,r,u+1,t,i)}return}while(true)
var _={x0:r,x1:t,y0:a,y1:i,doors:[]}
var d=0
for(var h=0;h<e;++h){var p=D[h]
if((p.x===r-1||p.x===t+1)&&p.y>=a&&p.y<=i||(p.y===a-1||p.y===i+1)&&p.x>=r&&p.x<=t){d++
_.doors.push(p)
p.rooms=p.rooms||[]
p.rooms.push(_)}}if(1===d){drawRect(r,a,t,i,C)
L.push(_)}else{var E=null
var g=0
for(var m=r;m<=t;++m)for(var T=a;T<=i;++T)if(m===r||m===t||T===a||T===i)if(m===r&&doorAt(e,m-1,T)||m===t&&doorAt(e,m+1,T)||T===a&&doorAt(e,m,T-1)||T===i&&doorAt(e,m,T+1));else{++g
if(!G.range(g))E=m+T*I}else O[m+T*I]=x
if(E)O[E]=k}}line(0,0,I-1,0,P)
line(I-1,0,I-1,r-1,P)
line(I-1,r-1,0,r-1,P)
line(0,r-1,0,0,P)
divide(0,1,1,I-2,r-2)
var o=M(a*I*r)
while(o&&L.length){var s=G.range(L.length)
var v=L[s]
p(L,s)
var l=v.x1-v.x0+1
var f=v.y1-v.y0+1
if(l<t+2||f<t+2)continue;--o
var u=1+G.range(l-t-2)
var c=1+G.range(f-t-2)
var _=v.x0+u
var d=v.y0+c
drawRect(_,d,_+t-1,d+t-1,g)}if(D[0])paintDepth(7,7,D[0])
O.max_depth=n
return O}},{"../glov/common/rand_alea.js":64,"../glov/common/util.js":66,assert:void 0}],24:[function(e,r,a){"use strict"
a.BYTES_PER_VERT=a.BYTES_PER_QUAD=void 0
a.bakedKeySame=bakedKeySame
a.generateSimpleLODMesh=generateSimpleLODMesh
a.meshCalc=meshCalc
a.meshCalcBakeRules=meshCalcBakeRules
a.meshCalcMaxPropsPerChunk=meshCalcMaxPropsPerChunk
a.meshCalcReset=meshCalcReset
a.meshCalcSetBakingMeshGetter=meshCalcSetBakingMeshGetter
a.meshCalcShadowBuf=meshCalcShadowBuf
var Rt=e("assert")
var t=e("../glov/common/vmath")
var R=t.unit_vec
var _=t.v3addScale
var O=t.v3copy
var g=t.v3dot
var D=t.v3iAdd
var m=t.v3iNormalize
var Ot=t.v3lerp
var d=t.v3scale
var Dt=t.v3set
var L=t.v3sub
var Lt=t.v4copy
var yt=t.v4set
var v=t.vec3
var i=e("../common/globals")
var n=i.CHUNK_SIZE
var o=i.ID2
var wt=i.ID_FACTOR
var s=e("./light_calc")
var Nt=s.lightCalc
var l=s.lightCalcBakeRules
var f=s.lightCalcReset
var Mt=s.sun_table
var bt=s.torch_table
var u=e("./tiles")
var c=u.setUnreleasedTiles
var Pt=u.TILE_INTANGIBLE
var Ct=u.tile_map_liquids
var xt=u.TILE_PASSABLE_LEAVES
var kt=u.TILE_PROP_BASE
var Ft=u.TILE_PROP_MAX
var Gt=u.TILE_STONE
var Ut=u.TILE_TINT_ORE
var h=Math.abs,p=Math.ceil,Bt=Math.max,Ht=Math.min,T=Math.sqrt
Rt(Mt&&bt)
var Wt
var Vt
var qt=1+wt+o
var zt=a.BYTES_PER_VERT=16
var Yt=a.BYTES_PER_QUAD=4*zt
var Kt
function meshCalcReset(e,r){f(Kt=e,r)}var jt={}
var E={}
function meshCalcBakeRules(e){c()
for(var r in e){jt[r]=e[r]
E[r]=false}l(jt)}var Xt
function meshCalcMaxPropsPerChunk(e){Xt=e}var Zt=null
var Qt=0
var A=0
function geomBufAddQuad(e){var r=Qt+e*Yt
if(r>A){var a=Bt(r,p(1.5*A),1024)
var t=new Uint8Array(a)
for(var i=0;i<Qt;++i)t[i]=Zt[i]
Zt=t
A=a}return Zt}var Jt=null
var $t=0
var S=0
function geomBufAlphaAddQuad(e){var r=$t+e*Yt
if(r>S){var a=Bt(r,p(1.5*S),1024)
var t=new Uint8Array(a)
for(var i=0;i<$t;++i)t[i]=Jt[i]
Jt=t
S=a}return Jt}var ei=null
var ri=0
var I=0
function geomBufLODAddQuad(e){var r=ri+e*Yt
if(r>I){var a=Bt(r,p(1.5*I),1024)
var t=new Uint8Array(a)
for(var i=0;i<ri;++i)t[i]=ei[i]
ei=t
I=a}return ei}var y=Int8Array
var w=[new y([0,0,1]),new y([0,0,-1]),new y([0,1,0]),new y([0,-1,0]),new y([1,0,0]),new y([-1,0,0])]
var ai=new y([1,-1,1,-1,1,-1])
var ti=[new y([2,0,1]),new y([2,0,1]),new y([1,0,2]),new y([1,0,2]),new y([0,1,2]),new y([0,1,2])]
var ii=new y([0,1,1,0,0,0,1,8,1,0,1,16,1,1,1,24,1,1,0,1,1,0,0,9,0,0,0,17,0,1,0,25,1,1,1,2,1,1,0,10,0,1,0,18,0,1,1,26,0,0,1,3,0,0,0,11,1,0,0,19,1,0,1,27,1,0,1,4,1,0,0,12,1,1,0,20,1,1,1,28,0,1,1,5,0,1,0,13,0,0,0,21,0,0,1,29])
var ni=new y([0,1,1,0,0,1,1,0,1,1,1,1,1,1,0,1,0,0,0,0,0,0,1,0,1,1,1,1,1,0,0,1,0,0,1,1,0,0,1,0,0,0,1,0,0,1,0,1,1,0,1,1,0,0,1,1,0,1,1,1,0,1,1,0,1,0,0,0,0,0,0,1])
var oi=function(){var e=function(){var e=0
var r=[]
for(var a=0;a<6;++a){var t=new y(3)
t[0]=ii[e+4]-ii[e++]
t[1]=ii[e+4]-ii[e++]
t[2]=ii[e+4]-ii[e++]
e++
var i=new y(3)
i[0]=ii[e+4]-ii[e++]
i[1]=ii[e+4]-ii[e++]
i[2]=ii[e+4]-ii[e++]
e+=9
r.push([t,i])}return r}()
var r=new y([-1,-1,1,-1,1,1,-1,1])
var a=new y(3)
function deltaToIdx(e){Rt(e[0]>=-1&&e[0]<=1)
Rt(e[1]>=-1&&e[1]<=1)
Rt(e[2]>=-1&&e[2]<=1)
return e[0]+1+3*(e[1]+1)+9*(e[2]+1)}function deltaToFace(e){Rt(h(e[0])+h(e[1])+h(e[2])===1)
if(e[2])return e[2]>0?0:1
if(e[1])return e[1]>0?2:3
return e[0]>0?4:5}var t=new y(216)
var i=0
for(var n=0;n<6;++n){var o=w[n]
var s=e[n]
var v=s[0]
var l=s[1]
for(var f=0;f<4;++f){var u=r[2*f]
var c=r[2*f+1]
t[i++]=deltaToFace(d(a,v,u))
t[i++]=deltaToFace(d(a,l,c))
t[i++]=deltaToIdx(o)
t[i++]=deltaToIdx(_(a,o,v,u))
t[i++]=deltaToIdx(_(a,o,l,c))
t[i++]=deltaToIdx(_(a,_(a,o,l,c),v,u))
t[i++]=deltaToIdx(d(a,v,u))
t[i++]=deltaToIdx(d(a,l,c))
t[i++]=deltaToIdx(_(a,d(a,l,c),v,u))}}Rt.equal(i,t.length)
return t}()
var si=[145,50,100,200]
var vi=[19,137,76,38]
var li=new y([12,16,14,10,14,16,12,10,14,22,12,4,12,22,14,4,10,22,16,4,16,22,10,4])
var fi=new y([21,25,23,19,5,7,3,1,17,25,15,7,9,19,11,1,11,23,17,5,15,21,9,3])
var ui=new y([15,17,11,9,17,15,9,11,23,21,3,5,21,23,5,3,19,25,7,1,25,19,1,7])
var ci=new y([24,26,20,18,8,6,0,2,26,24,6,8,18,20,2,0,20,26,8,2,24,18,0,6])
var _i=[new y([-1,-1,-1]),new y([0,-1,-1]),new y([1,-1,-1]),new y([-1,0,-1]),new y([0,0,-1]),new y([1,0,-1]),new y([-1,1,-1]),new y([0,1,-1]),new y([1,1,-1]),new y([-1,-1,0]),new y([0,-1,0]),new y([1,-1,0]),new y([-1,0,0]),new y([0,0,0]),new y([1,0,0]),new y([-1,1,0]),new y([0,1,0]),new y([1,1,0]),new y([-1,-1,1]),new y([0,-1,1]),new y([1,-1,1]),new y([-1,0,1]),new y([0,0,1]),new y([1,0,1]),new y([-1,1,1]),new y([0,1,1]),new y([1,1,1])]
var N=[new y([-1,-1,-1]),new y([1,-1,-1]),new y([-1,1,-1]),new y([1,1,-1]),new y([-1,-1,1]),new y([1,-1,1]),new y([-1,1,1]),new y([1,1,1])]
var di=[new y([-1,-1,-1]),new y([0,-1,-1]),new y([-1,0,-1]),new y([0,0,-1]),new y([-1,-1,0]),new y([0,-1,0]),new y([-1,0,0]),new y([0,0,0])]
var M=.25
var hi=[new Float32Array([0,0,M,.9]),new Float32Array([0,0,-M,.9]),new Float32Array([0,M,0,1]),new Float32Array([0,-M,0,1]),new Float32Array([M,0,0,.95]),new Float32Array([-M,0,0,.95])]
var b=new y([4,7,5,6,0,3,1,2,2,7,3,6,0,5,1,4,1,7,3,5,0,6,2,4])
var pi=new y(3)
var Ei=new y(3)
var gi=new Uint8Array(4)
var mi=new Uint8Array(4)
var Ti=new Uint8Array(4)
var Ai=new Uint8Array(4)
var Si=new Uint8Array(4)
var Ii=new Uint8Array(4)
var Ri=new Array(3)
var Oi=new Array(3)
var Di=new Array(3)
var Li=new Array(3)
var yi=new Array(3)
var wi=new Array(3)
var Ni
var Mi
var bi
var Pi
for(var P=0;P<=2;++P){Ri[P]=new Array(3)
Oi[P]=new Array(3)
Di[P]=new Array(3)
Li[P]=new Array(3)
yi[P]=new Array(3)
wi[P]=new Array(3)
for(var C=0;C<=2;++C){Ri[P][C]=new Array(3)
Oi[P][C]=new Array(3)
Di[P][C]=new Array(3)
Li[P][C]=new Array(3)
yi[P][C]=new Array(3)
wi[P][C]=new Array(3)}}function neighborGet(e){if(!(240&(e[0]|e[1]|e[2])))return Mi[256*e[2]+16*e[1]+e[0]]
var r=e[0]
var a=e[1]
var t=e[2]
var i=Ri[1]
if(t<0){i=Ri[0]
t+=16}else if(t>=16){i=Ri[2]
t-=16}var n=i[1]
if(a<0){n=i[0]
a+=16}else if(a>=16){n=i[2]
a-=16}var o=n[1]
if(r<0){o=n[0]
r+=16}else if(r>=16){o=n[2]
r-=16}if(!o)return 0
return o[256*t+16*a+r]}function neighborGetLiquidFirst(e){var r=e[0]
var a=e[1]
var t=e[2]
var i=256*t+16*a+r
if(!(240&(r|a|t)))return bi[i]||(void 0===Mi?0:Mi&&Mi[i])
var n=t<0?0:t<16?1:2
var o=a<0?0:a<16?1:2
var s=r<0?0:r<16?1:2
Rt((i-=4096*(n-1)+256*(o-1)+16*(s-1))>=0&&i<4096)
var v=Ri[n][o][s]
var l=Oi[n][o][s]
if(void 0===v)return 0
return l&&l[i]||v&&v[i]}function neighborGetLight(e,r){if(!(240&(r[0]|r[1]|r[2])))return e.default?e.default[256*r[2]+16*r[1]+r[0]]:0
var a=r[0]
var t=r[1]
var i=r[2]
var n
if(i<0){n=0
i+=16}else if(i>=16){n=2
i-=16}else n=1
var o=e[n]
var s=wi[n]
n=1
if(t<0){n=0
t+=16}else if(t>=16){n=2
t-=16}else n=1
var v=o[n]
var l=s[n]
if(a<0){n=0
a+=16}else if(a>=16){n=2
a-=16}else n=1
var f=v[n]
if(!f)return 0
l[n]=1
return f[256*i+16*t+a]}var Ci=[0,0,0,0,257,0]
var xi=[0,0,0,0,0,0]
var ki
function neighborGetUnchunked(e){var r
if(e[0]<0)r=r||ki[0]
if(e[0]>=Ni.size[0])r=r||ki[1]
if(e[1]<0)r=r||ki[2]
if(e[1]>=Ni.size[1])r=r||ki[3]
if(e[2]<0)r=r||ki[4]
if(e[2]>=Ni.size[2])r=r||ki[5]
if(void 0!==r)return r
return Ni.data[e[2]*Ni.stride2+e[1]*Ni.stride1+e[0]]}function neighborGetUnchunkedLiquidFirst(e){if(e[0]<0||e[0]>=Ni.size[0]||e[1]<0||e[1]>=Ni.size[1]||e[2]<0||e[2]>=Ni.size[2])return 0
return Ni.liquid[e[2]*Ni.stride2+e[1]*Ni.stride1+e[0]]||Ni.data&&neighborGetUnchunked(e)||0}var Fi
var x=new y(3)
function neighborGetDelta(e){x[0]=pi[0]+e[0]
x[1]=pi[1]+e[1]
x[2]=pi[2]+e[2]
return Fi(x)}function neighborGetDeltaVisible(e){var r=neighborGetDelta(e)
return r&&r<Vt}function neighborGetLightDelta(e,r){x[0]=pi[0]+r[0]
x[1]=pi[1]+r[1]
x[2]=pi[2]+r[2]
return neighborGetLight(e,x)}function neighborGetProp(e){if(!(240&(e[0]|e[1]|e[2])))return Pi[256*e[2]+16*e[1]+e[0]]
var r=e[0]
var a=e[1]
var t=e[2]
var i=Di[1]
if(t<0){i=Di[0]
t+=16}else if(t>=16){i=Di[2]
t-=16}var n=i[1]
if(a<0){n=i[0]
a+=16}else if(a>=16){n=i[2]
a-=16}var o=n[1]
if(r<0){o=n[0]
r+=16}else if(r>=16){o=n[2]
r-=16}Rt(o)
return o[256*t+16*a+r]}var k=new y(3)
function neighborAndGetProp(e){var r=e-kt
for(var a=r;a>=0;--a){k[2]=x[2]-a
for(var t=r-a;t>=0;--t){k[1]=x[1]-t
var i=r-a-t
k[0]=x[0]-i
var n=neighborGetProp(k)
if(n&&n.size[0]>i&&n.size[1]>t&&n.size[2]>a)return n}}return null}var Gi=function(){var e=[[0,0,1],[0,1,0],[1,0,0]]
var o=[]
var r=new y(3)
for(var a=0;a<N.length;++a){var t=N[a]
var i=o[a]=[]
for(var n=0;n<w.length;++n){var s=w[n]
var v=[]
x[0]=t[0]>0?0:-1
x[1]=t[1]>0?0:-1
x[2]=t[2]>0?0:-1
v.push(x.slice(0))
for(var l=0;l<e.length;++l){var f=e[l]
r[0]=x[0]+t[0]*f[0]
r[1]=x[1]+t[1]*f[1]
r[2]=x[2]+t[2]*f[2]
var u=r.slice(0)
u.wt=.5
if(s[0]&&f[0]||s[1]&&f[1]||s[2]&&f[2])u.wt=3
v.push(u)}v.sort(function(e,r){return e.wt-r.wt})
var c=new Array(3*v.length)
var _=0
c[_++]=v[0][0]
c[_++]=v[0][1]
c[_++]=v[0][2]
var d=v[0]
for(var h=1;h<v.length;++h){c[_++]=v[h][0]-d[0]
c[_++]=v[h][1]-d[1]
c[_++]=v[h][2]-d[2]
d=v[h]}i[n]=c}}return function getAOOctantSum2Fn(e,r,a){var t=o[r][a]
x[0]=e[0]+t[0]
x[1]=e[1]+t[1]
x[2]=e[2]+t[2]
var i=0
var n=Fi(x)
if(n){if(n<Wt)return 1
i+=n>=kt?.2:n>=Vt?0:.2}x[0]+=t[3]
x[1]+=t[4]
x[2]+=t[5]
if(n=Fi(x))i+=n>=Wt?n>=kt?.05:n>=Vt?0:.05:.1
x[0]+=t[6]
x[1]+=t[7]
x[2]+=t[8]
if(n=Fi(x))i+=n>=Wt?n>=kt?.05:n>=Vt?0:.05:.1
x[0]+=t[9]
x[1]+=t[10]
x[2]+=t[11]
if(n=Fi(x))i+=n>=Wt?n>=kt?.3:n>=Vt?0:.3:.6
return i}}()
var Ui=function(){var h=[]
function init(l){var f=new Int32Array(3)
var u=new Int32Array(3)
var c=v()
var _=v()
var d=v()
function calcRay(e,r,a){Dt(d,e,r,a)
m(d)
var t=[]
t.dir=d.slice(0)
var i=l
Dt(f,0,0,0)
for(var n=0;n<3;++n)if(!d[n]){u[n]=0
c[n]=i+1}else if(d[n]<0){u[n]=-1
c[n]=f[n]/d[n]
_[n]=-1/d[n]}else{c[n]=(f[n]+1)/d[n]
u[n]=1
_[n]=1/d[n]}var o=0
do{var s=c[0]<c[1]?0:1
if(c[2]<c[s])s=2
if(c[s]>i)break
o=c[s]
f[s]+=u[s]
c[s]+=_[s]
var v=1-o/i
t.push([f[0],f[1],f[2],1-(1-v)*(1-v)])}while(true)
return t}function pointsOnSphere(e){var r=[]
var a=Math.PI*(3-T(5))
var t=2/e
for(var i=0;i<e;++i){var n=i*t-1+t/2
var o=T(1-n*n)
var s=i*a
r.push(v(Math.cos(s)*o,n,Math.sin(s)*o))}return r}h=pointsOnSphere(80).filter(function(e){return e[0]>=0&&e[1]>=0&&e[2]>=0}).map(function(e){return calcRay(e[0],e[1],e[2])})}init(3)
function findChild(e,r){for(var a=0;a<e.children.length;++a){var t=e.children[a].pos
if(t[0]===r[0]&&t[1]===r[1]&&t[2]===r[2])return e.children[a]}var i={pos:new y(r),value:0,children:[]}
e.children.push(i)
return i}var d=new y(3)
var p=new y(3)
function buildTree(e,r){var a=w[r]
var t=N[e]
p[0]=t[0]>0?0:-1
p[1]=t[1]>0?0:-1
p[2]=t[2]>0?0:-1
var i=0
for(var n=0;n<h.length;++n){var o=h[n]
i+=Math.abs(g(o.dir,a))}var s={pos:new y(p),value:0,children:[]}
for(var v=0;v<h.length;++v){var l=h[v]
var f=1/(l.length+1)*Math.abs(g(l.dir,a))/i
var u=s
u.value+=f
for(var c=0;c<l.length;++c){var _=l[c]
d[0]=p[0]+t[0]*_[0]
d[1]=p[1]+t[1]*_[1]
d[2]=p[2]+t[2]*_[2];(u=findChild(u,d)).value+=f}}return s}var t=[]
for(var e=0;e<w.length;++e){t[e]=[]
for(var r=0;r<N.length;++r)t[e][r]=buildTree(r,e)}var i
function traverse(e,r){d[0]=r[0]+e.pos[0]
d[1]=r[1]+e.pos[1]
d[2]=r[2]+e.pos[2]
var a=Fi(d)
if(a){if(a<Wt)return}else i+=e.value
for(var t=0;t<e.children.length;++t)traverse(e.children[t],r)}return function getAOOctantRayCast3Fn(e,r,a){i=0
traverse(t[a][r],e)
return 1-i}}()
var Bi=function(){var p=[]
var e=0
function init(l){if(l===e)return
e=l
var f=new Int32Array(3)
var u=new Int32Array(3)
var c=v()
var _=v()
var d=v()
function calcRay(e,r,a){Dt(d,e,r,a)
m(d)
var t=[]
t.dir=d.slice(0)
var i=l
Dt(f,0,0,0)
for(var n=0;n<3;++n)if(!d[n]){u[n]=0
c[n]=i+1}else if(d[n]<0){u[n]=-1
c[n]=f[n]/d[n]
_[n]=-1/d[n]}else{c[n]=(f[n]+1)/d[n]
u[n]=1
_[n]=1/d[n]}var o=0
do{var s=c[0]<c[1]?0:1
if(c[2]<c[s])s=2
if(c[s]>i)break
o=c[s]
f[s]+=u[s]
c[s]+=_[s]
var v=1-o/i
t.push([f[0],f[1],f[2],1-(1-v)*(1-v)])}while(true)
return t}function pointsOnSphere(e){var r=[]
var a=Math.PI*(3-T(5))
var t=2/e
for(var i=0;i<e;++i){var n=i*t-1+t/2
var o=T(1-n*n)
var s=i*a
r.push(v(Math.cos(s)*o,n,Math.sin(s)*o))}return r}p=pointsOnSphere(80).filter(function(e){return e[0]>=0&&e[1]>=0&&e[2]>=0}).map(function(e){return calcRay(e[0],e[1],e[2])})}var E=new y(3)
return function getAOOctantRayCastFn(e,r,a,t){init(Bt(e,3))
var i=w[t]
var n=N[a]
x[0]=r[0]+(n[0]>0?0:-1)
x[1]=r[1]+(n[1]>0?0:-1)
x[2]=r[2]+(n[2]>0?0:-1)
var o=Fi(x)
var s=1
if(o){if(o<Wt)return 1
s=0}var v=0
var l=0
for(var f=0;f<p.length;++f){var u=p[f]
var c=Math.abs(g(u.dir,i))
l+=c
var _=s
for(var d=0;d<u.length;++d){var h=u[d]
E[0]=x[0]+n[0]*h[0]
E[1]=x[1]+n[1]*h[1]
E[2]=x[2]+n[2]*h[2]
if(o=Fi(E)){if(o<Wt)break}else++_}if(0){if(_===u.length)v+=c}else v+=_/(u.length+1)*c}return 1-v/l}}()
var Hi=[[[0,0,1,0],[0,0,0,1],[0,1,2,3,4,5],[0,1,2,3]],[[0,1,0,-1],[0,0,1,0],[0,1,5,4,2,3],[1,2,3,0]],[[1,0,-1,0],[0,1,0,-1],[0,1,3,2,5,4],[2,3,0,1]],[[0,0,0,1],[1,0,-1,0],[0,1,4,5,3,2],[3,0,1,2]]]
for(var F=0;F<Hi.length;++F){var G=Hi[F][3]
for(var U=0;U<4;++U)G[U<<3]=G[U]<<3}var B
function meshCalcSetBakingMeshGetter(e){B=e}var H={}
function bakedKeyCName(e){var r=H[e]
if(!r){r=e.split(/[-,]/)[0]
H[e]=r}return r}function bakedKeySame(e,r){if(!e||!r)return false
return bakedKeyCName(e)===bakedKeyCName(r)}var Wi=new y(3)
var Vi=7
var qi=new Uint32Array(n*n*10*Vi)
var zi=new Uint8Array(qi.buffer)
var Yi=v()
var Ki=v()
var ji=new y(3)
var Xi=new Uint8Array(n*n*n)
var Zi=new Uint8Array(n*n*n)
Zi.fill(255)
var Qi=new Array(8)
var Ji=[0,0,0,0,0,0,0]
var $i=[0,0,0,0,0,0,0]
var en=[true,true,true,false,false,false,false]
var rn=new Array(7)
var an={}
var tn=new Uint8Array(235200)
var nn
var on
var sn
function aoFromCache(e){var r=on+e*sn
var a=tn[r]
if(1!==a)return a
var t=4*e
var i=nn(ji,b[t++],e)
var n=nn(ji,b[t++],e)
var o=nn(ji,b[t++],e)
var s=nn(ji,b[t++],e)
var v=Ht(i,n)
var l=Ht(o,s)
i=Bt(i,l)
n=Bt(n,l)
o=Bt(o,v)
s=Bt(s,v)
var f=Bt(0,4-(i+o+n+s))/4*255|0
if(1===f)f=0
return tn[r]=f}function meshCalcInternal(e,r,a){profilerStart("meshCalcInternal")
r.ver_meshing=e.ver_meshing
var t=(a=a||{}).ao||0
var i=a.lighting||0
var n=a.do_force_mesh||0
var o=bt
var s=Mt
var v=false
if(2===i){t=0
v=true}var l=a,f=l.not_world,u=l.skip_greedy_meshing,c=l.need_offs
if(!i){if(f)yt(Ti,255,255,255,255)
else yt(Ti,0,0,0,0)
yt(mi,255,255,255,255)
Lt(Ii,Ti)
Lt(Si,mi)}if(!t){yt(gi,255,255,255,255)
Lt(Ai,gi)}var _=a.liquid
var d=_?Ct:e.tile_map
var h=d.alpha_map||an
var p=d.doublesided_map||an
var E=n&&d.force_mesh_map||an
var g=d.tile_rate||an
var m=d.tint_map||an
var T=a.tint_colors||d.tint_colors||an
var A=[]
var S=[]
var I=d.tile_override||null
Vt=d.tile_no_mesh
Wt=d.tile_non_opaque
Rt(Vt&&Wt)
if(f){Pi=(Ni=e).baked_props||an
if(_)Fi=neighborGetUnchunkedLiquidFirst
else Fi=neighborGetUnchunked
if(a.over_tile)ki=a.over_tile
else if(a.ground)ki=Ci
else ki=xi}else{Mi=e.data
if(_){bi=e.liquid
Fi=neighborGetLiquidFirst}else{Pi=e.baked_props||an
Fi=neighborGet}var R=e.full
var O=e.chunk_id-qt
for(var D=0;D<=2;++D)for(var L=0;L<=2;++L){var y=O+(D*wt+L)*wt
for(var w=0;w<=2;++w,++y){var N=Kt[y]
if(N){R=R&&N.full
Ri[D][L][w]=N.data
if(_)Oi[D][L][w]=N.liquid
else Di[D][L][w]=N.baked_props||an}else{Ri[D][L][w]=void 0
if(_)Oi[D][L][w]=void 0
else Di[D][L][w]=an}}}if(R)return void profilerStop("meshCalcInternal")
if(i){if(!a.did_lighting){a.did_lighting=true
Nt(e)}Li.default=e.light_sun
yi.default=e.light_torch
for(var M=0;M<=2;++M)for(var b=0;b<=2;++b)for(var P=0;P<=2;++P){var C=Kt[e.chunk_id+(M*wt+b)*wt+P-qt]
Li[M][b][P]=C&&C.light_sun
yi[M][b][P]=C&&C.light_torch
wi[M][b][P]=0}}}ri=$t=Qt=0
var x=e.size
var k=Bt(x[0]*x[1],Bt(x[1]*x[2],x[0]*x[2]))
Rt(qi.length>=k*Vi)
var F=zi
var G=qi
G.fill(0)
var U
nn=t<=2?Gi:3===t?Ui:Bi.bind(null,t)
var B=x[0]+1
var H=B*(x[1]+1)
sn=H*(x[2]+1)
if(t){var W=6*sn
if(tn.length<W){console.warn("Resizing ao_cache to "+W+", update initial size")
tn=new Uint8Array(W)}tn.fill(1)}var V=a.for_baking||a.noscale?1:7
var q=a.sway
var z=c?7:0
var Y
var K=[]
if(!_)if(e.baked_props){var j=i?e.light_sun||Xi:Zi
Rt(void 0!==Xt)
var X=Xt
for(var Z in e.baked_props){var Q=e.baked_props[Z]
if(!Q.key)continue
Z=Number(Z)
var J=jt[Q.key]
if(!J)Rt(J,'Missing baked ruleset for "'+Q.key+'" ('+Object.keys(jt).length+" found)")
var $=15&Z
var ee=(240&Z)>>4
var re=Z>>8
Dt(pi,$,ee,re)
var ae=void 0
var te=J.rules
for(var ie=0;ie<te.length;++ie){var ne=true
if((ae=te[ie]).same)for(var oe=0;ne&&oe<ae.same.length;++oe){var se=neighborGetDelta(ae.same[oe])
if(se&&se>=kt&&se<=Ft){var ve=neighborAndGetProp(se)
if(!ve||!bakedKeySame(ve.key,Q.key))ne=false}else ne=false}if(ae.notsame)for(var le=0;ne&&le<ae.notsame.length;++le){var fe=neighborGetDelta(ae.notsame[le])
if(fe&&fe>=kt&&fe<=Ft){var ue=neighborAndGetProp(fe)
if(ue&&bakedKeySame(ue.key,Q.key))ne=false}}if(ae.tangible)for(var ce=0;ne&&ce<ae.tangible.length;++ce){var _e=neighborGetDelta(ae.tangible[ce])
if(!_e)ne=false
else if(_e>=Pt)if(_e>=kt&&_e<=Ft){var de=neighborAndGetProp(_e)
if(!de)ne=false
else if(!de.tangible)ne=false
else if(ae.tangible_not_same&&bakedKeySame(de.key,Q.key))ne=false}else ne=false}if(ae.intangible)for(var he=0;ne&&he<ae.intangible.length;++he){var pe=neighborGetDelta(ae.intangible[he])
if(pe)if(pe>=Pt){if(pe>=kt&&pe<=Ft){var Ee=neighborAndGetProp(pe)
if(Ee&&Ee.tangible)ne=false}}else ne=false}if(ae.empty)for(var ge=0;ne&&ge<ae.empty.length;++ge)if(neighborGetDelta(ae.empty[ge]))ne=false
if(ae.period)if($%ae.period[0]^ee%ae.period[1]^re%ae.period[2])ne=false
if(ne)break}if(!ae)continue
var me=ae.data.meshing
Rt(me)
if(--X<0){var Te=Ht($+Q.size[0],x[0])
var Ae=Ht(ee+Q.size[1],x[1])
var Se=Ht(re+Q.size[2],x[2])
for(var Ie=re;Ie<Se;++Ie)for(var Re=ee;Re<Ae;++Re)for(var Oe=$;Oe<Te;++Oe){var De=(Ie*x[1]+Re)*x[0]+Oe
K.push(De,e.data[De])
e.data[De]=Q.tangible?Gt:xt}continue}var Le=s[j[Z]]
var ye=me.bake_offset
var we=J.size
var Ne=(void 0===ae.rot?Q.rot:ae.rot)||0
var Me=Hi[Ne]
var be=Me[0]
var Pe=Me[1]
var Ce=Me[2]
var xe=Me[3]
var ke=7*($+be[0]*we[0]+be[1]*we[1])
var Fe=7*(ee+Pe[0]*we[0]+Pe[1]*we[1])
var Ge=7*re
for(var Ue=0;Ue<8;++Ue){Dt(pi,$+(1&Ue?Q.size[0]:0),ee+(2&Ue?Q.size[1]:0),re+(4&Ue?Q.size[2]:0))
var Be=Y=0
for(var He=0;He<8;++He){var We=di[He]
var Ve=neighborGetDelta(We)
if(!Ve||Ve>=Wt){Y+=o[neighborGetLightDelta(yi,We)]
Be++}}if(!Be)Be=1
Qi[Ue]=Y/Be}Rt(!me.alpha)
for(var qe=0;qe<2;++qe){var ze=qe?me.lod_data:me.data
Rt(ze)
var Ye=ze.length/Yt
var Ke=qe?geomBufLODAddQuad(Ye):geomBufAddQuad(Ye)
var je=0
var Xe=qe?ri:Qt
for(var Ze=0;Ze<Ye;++Ze)for(var Qe=0;Qe<4;++Qe){var Je=ze[je++]+ye[0]
var $e=ze[je++]+ye[1]
var er=ze[je++]+ye[2]
var rr=ke+be[2]*Je+be[3]*$e
var ar=Fe+Pe[2]*Je+Pe[3]*$e
Ke[Xe++]=rr+z
Ke[Xe++]=ar+z
Ke[Xe++]=Ge+er+z
var tr=ze[je++]
var ir=ze[je++]
var nr=Ce[7&ir]
if(nr<2){var or=240&tr
tr=15&(tr<<4-Ne|(15&tr)>>Ne)
tr|=240&((240&or)<<4-Ne|or>>Ne)}Ke[Xe++]=tr
ir=-8&ir|nr
if(nr<2)ir=-25&ir|xe[24&ir]
Ke[Xe++]=ir
Ke[Xe++]=ze[je++]
Ke[Xe++]=ze[je++]
var sr=hi[nr]
var vr=(rr-7*$)/(7*Q.size[0])
var lr=(ar-7*ee)/(7*Q.size[1])
var fr=er/(7*Q.size[2])
var ur=Ht(1,Bt(0,sr[0]+vr))
var cr=Ht(1,Bt(0,sr[1]+lr))
var _r=Ht(1,Bt(0,sr[2]+fr))
var dr=(1-cr)*((1-ur)*Qi[0]+ur*Qi[1])+cr*((1-ur)*Qi[2]+ur*Qi[3])
var hr=(1-cr)*((1-ur)*Qi[4]+ur*Qi[5])+cr*((1-ur)*Qi[6]+ur*Qi[7])
Ke[Xe++]=((1-_r)*dr+_r*hr)*sr[3]
je++
Ke[Xe++]=ze[je++]
Ke[Xe++]=ze[je++]
Ke[Xe++]=ze[je++]
Ke[Xe++]=Le
je++
Ke[Xe++]=ze[je++]
Ke[Xe++]=Le
je++
var pr=Ht(1,Bt(0,vr))
var Er=Ht(1,Bt(0,lr))
var gr=Ht(1,Bt(0,fr))
var mr=(1-Er)*((1-pr)*Qi[0]+pr*Qi[1])+Er*((1-pr)*Qi[2]+pr*Qi[3])
var Tr=(1-Er)*((1-pr)*Qi[4]+pr*Qi[5])+Er*((1-pr)*Qi[6]+pr*Qi[7])
Ke[Xe++]=(1-gr)*mr+gr*Tr
je++
Ke[Xe++]=ze[je++]}Rt.equal(je,ze.length)
if(qe)ri=Xe
else Qt=Xe}}}var Ar=Qt
var Sr=false
var Ir
var Rr
var Or
var Dr
var Lr
for(var yr=0;yr<6;++yr){var wr=(U=ti[yr])[0]
var Nr=U[1]
var Mr=U[2]
var br=x[U[0]]
var Pr=x[U[1]]
var Cr=x[U[2]]
var xr=ai[yr]
var kr=xr
var Fr=kr>0?0:br-1
var Gr=kr>0?br:-1
Wi[wr]=1
for(pi[wr]=Fr;pi[wr]!==Gr;pi[wr]+=kr){var Ur=-1
Ei[wr]=pi[wr]+xr
for(var Br=0,Hr=0;Hr<Pr;++Hr){Ei[Nr]=pi[Nr]=Hr
for(var Wr=0;Wr<Cr;++Wr,Br+=Vi){pi[Mr]=Wr
var Vr=pi[2]*e.stride2+pi[1]*e.stride1+pi[0]
var qr=void 0
if(_)qr=e.liquid[Vr]
else qr=e.data[Vr]
if(!qr){G[Br]=0
continue}if(qr>=Vt&&!E[qr]){if(qr<kt)Sr=true
G[Br]=0
continue}Ei[Mr]=Wr
var zr=Fi(Ei)
if(zr)if(zr>=Wt);else{G[Br]=0
continue}var Yr=d[qr]
Rt(Yr)
if(zr===qr&&Yr.no_self){G[Br]=0
continue}var Kr=Yr.def
if(Yr.face)Kr=Yr.face[yr]||Kr
Ur=Br/7
if(yr>=2){if(Yr.above){pi[2]++
zr=Fi(pi)
pi[2]--
if(Yr.above[zr])Kr=Yr.above[zr]}if(Yr.below){pi[2]--
zr=Fi(pi)
pi[2]++
if(Yr.below[zr])Kr=Yr.below[zr]}}var jr=4*Br
F[jr++]=Kr
var Xr=4*yr
var Zr=0
for(var Qr=0;Qr<4;++Qr)if(!neighborGetDeltaVisible(_i[li[Xr+Qr]]))if(!neighborGetDeltaVisible(_i[fi[Xr+Qr]]))Zr|=si[Qr]
var Jr=240&Zr
Zr&=-241
for(var $r=0;$r<4;++$r){var ea=16<<$r
if(Jr&ea)continue
if(!neighborGetDeltaVisible(_i[ci[Xr+$r]]))if(!neighborGetDeltaVisible(_i[ui[Xr+$r]]))Zr|=ea}F[jr++]=Zr
if(t||i){var ra=4*yr*3
for(var aa=0;aa<4;++aa){if(t){ji[0]=pi[0]+ni[ra++]
ji[1]=pi[1]+ni[ra++]
ji[2]=pi[2]+ni[ra++]
on=ji[0]+ji[1]*B+ji[2]*H
Ir=aoFromCache(yr)
F[jr++]=Ir}var ta=Zr&vi[aa]
var ia=ta?7:i?4:0
var na=9*(4*yr+aa)
var oa=oi[na++]
var sa=oi[na++]
for(var va=0;va<ia;++va){if(va>=3)en[va]=false
var la=_i[oi[na++]]
var fa=neighborGetDelta(la)
if(!fa){$i[va]=Ji[va]=1
rn[va]=la}else if(fa>=Wt)if(fa>=kt){$i[va]=Ji[va]=.5
rn[va]=la}else if(fa>=Vt){$i[va]=Ji[va]=1
rn[va]=la}else{$i[va]=0
Ji[va]=1
rn[va]=la}else $i[va]=Ji[va]=0}if(i){for(var ua=Lr=Y=Dr=0;ua<4;++ua)if(3!==ua||Lr>1){var ca=Ji[ua]
if(ca){var _a=rn[ua]
Dr+=ca*s[neighborGetLightDelta(Li,_a)]
Y+=ca*o[neighborGetLightDelta(yi,_a)]
Lr++}}if(!Lr)Rt(false)
if(v)Lr=4
Or=Y/Lr
F[jr++]=Rr=Dr/Lr
F[jr++]=Or}if(ta){var da=$i
if(da[1]){en[3]=true
en[4]=true
if(da[4])en[6]=true}if(da[2]){en[3]=true
en[5]=true
if(da[5])en[6]=true}if(en[3]){if(da[3])en[6]=true
if(en[6]&&da[6])en[4]=en[5]=true}if(t){var ha=Ir
var pa=1
if(da[4]&&(da[1]||da[2]&&da[5]&&da[6])||!da[5]&&da[6]&&da[2]&&da[3]){ha+=aoFromCache(oa)
pa++}if(da[5]&&(da[2]||da[1]&&da[4]&&da[6])||!da[4]&&da[6]&&da[1]&&da[3]){ha+=aoFromCache(sa)
pa++}if(da[5]&&da[2]&&da[3]&&(!da[6]&&da[1]||!da[1]&&da[6])){ha+=aoFromCache(1^oa)
pa++}if(da[4]&&da[1]&&da[3]&&(!da[6]&&da[2]||!da[2]&&da[6])){ha+=aoFromCache(1^sa)
pa++}F[jr++]=Bt(0,Ht(255,ha/pa|0))}if(i){if(en[3])for(var Ea=4;Ea<7;++Ea)if(en[Ea]){var ga=Ji[Ea]
if(ga){var ma=rn[Ea]
Dr+=ga*s[neighborGetLightDelta(Li,ma)]
Y+=ga*o[neighborGetLightDelta(yi,ma)]
Lr++}}F[jr++]=Dr/Lr
F[jr++]=Y/Lr}}else{if(t)F[jr++]=Ir
if(i){F[jr++]=Rr
F[jr++]=Or}}}}}}for(var Ta=0;Ta<=Ur;++Ta){var Aa=7*Ta
var Sa=G[Aa]
if(!Sa)continue
var Ia=G[Aa+1]
var Ra=G[Aa+2]
var Oa=G[Aa+3]
var Da=G[Aa+4]
var La=G[Aa+5]
var ya=G[Aa+6]
pi[Nr]=Ta/Cr
pi[Mr]=Ta%Cr
var wa=1
var Na=1
var Ma=Cr
var ba=Cr-pi[Mr]
var Pa=Pr-pi[Nr]
for(var Ca=0;Ca<Pa;++Ca){var xa=Ta+Ca*Cr
var ka=7*xa
var Fa=ka+7*Ht(ba,Ma)
while(ka<Fa&&G[ka]===Sa&&G[ka+1]===Ia&&G[ka+2]===Ra&&G[ka+3]===Oa&&G[ka+4]===Da&&G[ka+5]===La&&G[ka+6]===ya)ka+=7
var Ga=ka/7-xa
if(!Ga)break
if((Ca+1)*Ga>wa*Na){wa=Ga
Na=Ca+1}Ma=Ga}if(u)wa=Na=1
for(var Ua=0;Ua<Na;++Ua){var Ba=7*(Ta+Ua*Cr)
for(var Ha=0;Ha<wa;++Ha,Ba+=7)if(Ua||Ha)G[Ba]=0}Wi[Nr]=Na
Wi[Mr]=wa
var Wa=4*Aa
var Va=F[Wa++]
var qa=F[Wa++]
if(t&&i)for(var za=0;za<4;++za){gi[za]=F[Wa++]
mi[za]=F[Wa++]
Ti[za]=F[Wa++]
Ai[za]=F[Wa++]
Si[za]=F[Wa++]
Ii[za]=F[Wa++]}else if(t)for(var Ya=0;Ya<4;++Ya){gi[Ya]=F[Wa++]
Ai[Ya]=F[Wa++]}else if(i)for(var Ka=0;Ka<4;++Ka){mi[Ka]=F[Wa++]
Ti[Ka]=F[Wa++]
Si[Ka]=F[Wa++]
Ii[Ka]=F[Wa++]}var ja=I&&I[Va]||Va
var Xa=Boolean(h[Va])
var Za=Boolean(p[Va])
var Qa=g[Va]||0
var Ja=m[Va]||0
var $a=T[Va]||null
var et=void 0
if(Ja){Rt(!$a)
if(Ja===Ut){$a=S[Ja]
if(!S[Ja])$a=S[Ja]=e.tintGenSingle(Ja)}else if(!(et=A[Ja]))et=A[Ja]=e.tintGen(Ja)}var rt=4*yr*4
var at=void 0
var tt=void 0
if(Xa){tt=geomBufAlphaAddQuad(1)
at=$t}else{tt=geomBufAddQuad(1)
at=Qt}var it=at
for(var nt=0;nt<4;++nt){var ot=pi[0]+ii[rt++]*Wi[0]
var st=pi[1]+ii[rt++]*Wi[1]
var vt=pi[2]+ii[rt++]*Wi[2]
tt[it++]=ot*V+z
tt[it++]=st*V+z
tt[it++]=vt*V+z
tt[it++]=qa
tt[it++]=ii[rt++]|Qa
tt[it++]=ja
tt[it++]=gi[nt]
tt[it++]=Ti[nt]
if($a){tt[it++]=255*$a[0]
tt[it++]=255*$a[1]
tt[it++]=255*$a[2]}else if(Ja){var lt=.0625*ot
var ft=.0625*st
Ot(Yi,lt,et[0],et[1])
Ot(Ki,lt,et[3],et[2])
Ot(Ki,ft,Yi,Ki)
tt[it++]=255*Ki[0]
tt[it++]=255*Ki[1]
tt[it++]=255*Ki[2]}else{tt[it++]=255
tt[it++]=255
tt[it++]=255}tt[it++]=mi[nt]
tt[it++]=Ai[nt]
tt[it++]=Si[nt]
tt[it++]=Ii[nt]
if(q){var ut=7*q
var ct=255/(ut*ut)
tt[it++]=vt*vt*ct}else tt[it++]=0}if(Xa)$t=it
else Qt=it
if(t||i)if(gi[0]*Bt(Ti[0],mi[0])+gi[2]*Bt(Ti[2],mi[2])>gi[1]*Bt(Ti[1],mi[1])+gi[3]*Bt(Ti[3],mi[3]))for(var _t=0;_t<zt;++_t){var dt=tt[at+_t]
tt[at+_t]=tt[at+_t+zt]
tt[at+_t+zt]=tt[at+_t+2*zt]
tt[at+_t+2*zt]=tt[at+_t+3*zt]
tt[at+_t+3*zt]=dt}if(Za){if(Xa){tt=geomBufAlphaAddQuad(1)
$t+=Yt}else{tt=geomBufAddQuad(1)
Qt+=Yt}var ht=at+Yt
for(var pt=0;pt<zt;++pt){tt[ht+pt]=tt[at+pt+3*zt]
tt[ht+pt+zt]=tt[at+pt+2*zt]
tt[ht+pt+2*zt]=tt[at+pt+zt]
tt[ht+pt+3*zt]=tt[at+pt]}}}}}if(_){if(Qt)r.liquid=Zt.slice(0,Qt)
Rt(!$t)
Rt(!ri)}else{r.data_high_tricount=Ar/Yt*2
r.data_mid_start=Ar/Yt*6
r.data_mid_tricount=(Qt-Ar)/Yt*2
r.data_low_start=Qt/Yt*6
r.data_low_tricount=ri/Yt*2
if(Qt)if(ri){r.data=new Uint8Array(Qt+ri)
r.data.set(new Uint8Array(Zt.buffer,Zt.byteOffset,Qt),0)
r.data.set(new Uint8Array(ei.buffer,ei.byteOffset,ri),Qt)}else r.data=Zt.slice(0,Qt)
else if(ri)r.data=ei.slice(0,ri)
if($t)r.alpha=Jt.slice(0,$t)}r.any_invisible=Sr
if(i&&a.used_lighting)for(var Et=0;Et<=2;++Et)for(var gt=0;gt<=2;++gt)for(var mt=0;mt<=2;++mt)if(wi[Et][gt][mt]){var Tt=e.chunk_id+(Et*wt+gt)*wt+mt-qt
a.used_lighting[Tt]=1}for(var At=0;At<K.length;){var St=K[At++]
var It=K[At++]
e.data[St]=It}profilerStop("meshCalcInternal")}var W=28e3
var V=false
function meshCalcShadowBuf(e){if(!e.data&&!(V&&e.liquid))return
var r=0
if(V&&e.liquid)r=e.liquid.length/zt
var a
var t=0
if(e.data){var i=e.data
Rt(i.length%Yt===0)
var n=e.data_high_tricount+e.data_mid_tricount
var o=0
if(n>W){var s=e.data_mid_tricount+e.data_low_tricount
n=Ht(s,W)
o=e.data_mid_start/6}var v=n/2*4
a=new Uint8Array(3*(r+v))
var l=o*Yt
for(var f=0;f<v;f++){a[t++]=i[f*zt+l]
a[t++]=i[f*zt+1+l]
a[t++]=i[f*zt+2+l]}}if(r){if(!a)a=new Uint8Array(3*r)
var u=e.liquid
for(var c=0;c<r;c++){a[t++]=u[c*zt]
a[t++]=u[c*zt+1]
a[t++]=u[c*zt+2]}}Rt.equal(t,a.length)
e.shadow_buf=a}function generateSimpleLODMesh(e,r,a){var t=new Uint8Array(6*Yt)
var i=0
var n=1
var o=0
var s=0
var v=63
var l=0
var f=a
var u=0
var c=void 0
var _=false
yt(Ti,0,0,0,0)
yt(mi,255,255,255,255)
Lt(Ii,Ti)
Lt(Si,mi)
yt(gi,255,255,255,255)
Lt(Ai,gi)
O(pi,e)
L(Wi,r,e)
D(Wi,R)
for(var d=0;d<6;++d){var h=4*d*4
for(var p=0;p<4;++p){var E=pi[0]+ii[h++]*Wi[0]
var g=pi[1]+ii[h++]*Wi[1]
var m=pi[2]+ii[h++]*Wi[2]
t[i++]=E*n+o
t[i++]=g*n+o
t[i++]=m*n+o
t[i++]=s
t[i++]=ii[h++]|l
t[i++]=v
t[i++]=gi[p]
t[i++]=Ti[p]
if(f){t[i++]=255*f[0]
t[i++]=255*f[1]
t[i++]=255*f[2]}else if(u){var T=.0625*E
var A=.0625*g
Ot(Yi,T,c[0],c[1])
Ot(Ki,T,c[3],c[2])
Ot(Ki,A,Yi,Ki)
t[i++]=255*Ki[0]
t[i++]=255*Ki[1]
t[i++]=255*Ki[2]}else{t[i++]=255
t[i++]=255
t[i++]=255}t[i++]=mi[p]
t[i++]=Ai[p]
t[i++]=Si[p]
t[i++]=Ii[p]
if(_){var S=7*_
var I=255/(S*S)
t[i++]=m*m*I}else t[i++]=0}}Rt.equal(i,t.length)
return t}function meshCalcPrep(e,r){profilerStart("meshCalcPrep")
if(!(r=r||{}).liquid&&e.baked_props)for(var a in e.baked_props){var t=e.baked_props[a]
if(!t.key)continue
var i=jt[t.key]
if(!i)Rt(i,'Missing baked ruleset for "'+t.key+'" ('+Object.keys(jt).length+" found)")
if(!E[t.key]){E[t.key]=true
var n=i.rules
for(var o=0;o<n.length;++o)B(n[o].data)}}profilerStop("meshCalcPrep")}function meshCalc(e,r,a){meshCalcPrep(e,a)
meshCalcInternal(e,r,a)}},{"../common/globals":46,"../glov/common/vmath":68,"./light_calc":17,"./tiles":41,assert:void 0}],25:[function(e,r,a){"use strict"
a.mesh=mesh
a.meshPre=meshPre
a.meshReset=meshReset
a.meshResetPre=meshResetPre
a.startup=startup
var W=e("assert")
var t=e("../glov/client/webfs").webFSOnReady
var i=e("../glov/common/util")
var V=i.clamp
var n=i.defaults
var o=i.empty
var I=e("../glov/common/verify")
var s=e("../glov/common/vmath").vec3
var v=e("../common/globals")
var q=v.CHUNK_SIZE
var z=v.CS2
var Y=v.ID2
var h=v.ID_FACTOR
var p=v.MEGACHUNK_SIZE
var l=e("../common/voxel_data_common.js")
var K=l.SUN_DECREASE
var j=l.SUN_INCREASE
var R=l.TORCH_DECREASE
var O=l.TORCH_INCREASE
var f=l.UNCHUNKED_ID
var X=l.ZMap
var Z=l.ZMAP_MAX
var D=l.ZMAP_UNDERGROUND
var Q=l.ZMAP_UNKNOWN
var E=e("./continent").continentHandleData
var u=e("./light_calc")
var c=e("./light_calc")
var J=c.LIGHT_SUN
var L=c.LIGHT_TORCH
var _=e("./mesh_calc")
var d=_.meshCalc
var g=_.meshCalcBakeRules
var m=_.meshCalcMaxPropsPerChunk
var T=_.meshCalcReset
var A=_.meshCalcSetBakingMeshGetter
var S=_.meshCalcShadowBuf
var y=e("./palette")
var w=y.paletteSetMeshReloadCallback
var N=y.paletteStartup
var M=e("./proc_gen").handleHexomeChoices
var b=e("./proc_gen_biomes")
var P=b.getChunkTintColor
var C=b.getVSTintColors
var $=e("./task_sched_worker")
var x=e("./tiles")
var k=x.setUnreleasedTiles
var F=x.tile_map_default
var ee=x.TILE_NON_OPAQUE
var G=x.TILE_TINT_MAX
var U=e("./voxel_data_xraw")
var B=U.loadXRAW
var H=U.reloadXRAW
var re=U.voxelDataXRAWStartup
var ae=Math.floor,te=Math.max,ie=Math.min,ne=Math.round
var oe=0
var se=1
var ve=2
var le
var fe
function VoxelDataWorker(e){this.chunk_id=e
this.data=null
this.liquid=null
this.baked_props=null
this.ver_data=0
this.ver_meshing=0
this.tile_map=F
this.world_pos=null
this.chunk_pos=null
var r=ne(e/Y)
this.vsid=e-r*Y
this.chunk_z=r
this.world_z1=(r+1)*q-1
this.light_sun=null
this.light_torch=null
this.light_need_init=L|J
this.light_sent=false
this.sun_clear_version=u.clear_version
this.sun_emit_version=new Array(6)
this.torch_clear_version=u.clear_version
this.torch_emit_version=new Array(6)
this.emitters_sun={}
this.emitters_torch={}
var a=fe[this.vsid]
if(!a)a=fe[this.vsid]={}
a[e]=this}VoxelDataWorker.prototype.stride1=16
VoxelDataWorker.prototype.stride2=256
VoxelDataWorker.prototype.full=false
VoxelDataWorker.prototype.size=new Int8Array([q,q,q])
VoxelDataWorker.prototype.unload=function(){delete le[this.chunk_id]
delete fe[this.vsid][this.chunk_id]}
VoxelDataWorker.prototype.get=function(e,r){var a=e[0]+16*e[1]+256*e[2]
if(r)return this.liquid[a]
else return this.data[a]}
VoxelDataWorker.prototype.worldPos=function(){var e=this.world_pos
if(!e){e=this.world_pos=s()
var r=this.chunk_id
var a=ne(r/Y)
var t=ne((r-=a*Y)/h)
r-=t*h
e[2]=a*q
e[1]=t*q
e[0]=r*q}return e}
VoxelDataWorker.prototype.chunkPos=function(){var e=this.chunk_pos
if(!e){e=this.chunk_pos=s()
var r=this.chunk_id
var a=ne(r/Y)
var t=ne((r-=a*Y)/h)
r-=t*h
e[2]=a
e[1]=t
e[0]=r}return e}
VoxelDataWorker.prototype.worldZ=function(){var e=this.world_z1-q+1
W.equal(this.worldPos()[2],e)
return e}
var ue=[]
for(var ce=0;ce<G;++ce)ue.push(new Array(4))
VoxelDataWorker.prototype.tintGen=function tintGen(e){W(this.chunk_id!==f)
var r=this.world_pos||this.worldPos()
var a=ue[e]
a[0]=C(this.vsid,r,e)
r[0]+=q
a[1]=C(this.vsid+1,r,e)
r[1]+=q
a[2]=C(this.vsid+h+1,r,e)
r[0]-=q
a[3]=C(this.vsid+h,r,e)
r[1]-=q
return a}
VoxelDataWorker.prototype.tintGenSingle=function tintGenSingle(e){return P(this.chunkPos(),e)}
function VoxelDataWorkerUtil(e){this.size=e
this.byte_size=this.size[0]*this.size[1]*this.size[2]
this.stride1=this.size[0]
this.stride2=this.size[0]*this.size[1]
this.data=new Uint8Array(this.byte_size)
this.baked_mesh_data=null}VoxelDataWorkerUtil.prototype.setUnchecked=function(e,r){this.data[e[2]*this.stride2+e[1]*this.stride1+e[0]]=r}
VoxelDataWorkerUtil.prototype.get=function(e){var r=e[0]+e[1]*this.stride1+e[2]*this.stride2
return this.data[r]}
VoxelDataWorkerUtil.prototype.updateGeometrySimple=function(e){if(false!==e.ao)e.ao=3
e.not_world=true
var r={data:null}
if(this.data){e.liquid=false
d(this,r,e)}this.baked_mesh_data=r.data}
var _e={}
var de={}
var he=[]
var pe=false
var Ee=false
function meshReset(e,r){Ee=false
r()}function meshResetPre(e){Ee=true
de={}
pe=false
fe=[]
_e={}
T(le=[],he=[])}var ge=[-Y-h-1,-Y-h,-Y-h+1,-Y-1,-Y,1-Y,-Y+h-1,-Y+h,-Y+h+1,-h-1,-h,1-h,-1,1,h-1,h,h+1,Y-h-1,Y-h,Y-h+1,Y-1,Y,Y+1,Y+h-1,Y+h,Y+h+1]
W.equal(ge.length,26)
var me=new X
for(var Te=0;Te<me.data.length;++Te)me.data[Te]=Z
var Ae
function meshPre(e){var r=e.chunks,a=e.unloads,t=e.zmap_updates
if(Ae)Ae.is_last=false
e.is_last=true
Ae=e
if(t)for(var i=0;i<t.length;++i){var n=t[i]
if(!he[n.vsid]||he[n.vsid]===me)he[n.vsid]=n.data===D?me:new X(n.data)
else if("server"===n.from){var o=de[n.vsid]
if(!o)o=de[n.vsid]=[]
o.from_server=n.data}else if("procgen"!==n.from);}if(a)for(var s=0;s<a.length;++s){var v=a[s]
var l=le[v]
if(l)l.unload()}if(r)for(var f=0;f<r.length;++f){var u=r[f]
var c=u.type,_=u.chunk_id,d=u.ver_data,h=u.data,p=u.light_dirty
var E=le[_]
if(!E)E=le[_]=new VoxelDataWorker(_)
if(p){var g=0
if(p&j)E.light_need_init|=J
if(p&K&&E.light_sun){E.light_need_init|=J
g|=J}if(p&O)E.light_need_init|=L
if(p&R&&E.light_torch){E.light_need_init|=L
g|=L}if(g)for(var m=0;m<26;++m){var T=_+ge[m]
var A=le[T]
if(A)A.light_need_init|=g}}var S=de[E.vsid]
if(!S)S=de[E.vsid]=[]
if(-1===S.indexOf(_)){S.push(_)
pe=true}if(!d)if(c===oe)E.data=null
else if(c===se)E.liquid=null
else E.baked_props=null
else{W(h)
if(c===ve){E.ver_props=d
E.baked_props=h}else{E.ver_data=d
if(!I(h instanceof Uint8Array))h=new Uint8Array(h)
if(c===oe)E.data=h
else E.liquid=h}}}}function findNewZ(e,r,a){var t=64;--a
while(t){--t
var i=le[e-=Y]
if(!i||!i.data)a-=q
else{var n=i.data
for(var o=15;o>=0;--o,--a){var s=n[r+o*z]
if(s&&s<ee)return V(a,Q,Z)}}}return Q}function chunkIdFromVSZ(e,r){return e+ae(r/q)*Y}var Se=[-h-1,-1,h-1,-h,0,h,1-h,1,h+1]
function zmapUpdate(e){var n
function dirty(e,r,a,t){r=ae(r/q)
a=ae(a/q)
if(!n)n={}
var i=n[e]
if(i){i[0]=ie(i[0],r)
i[1]=te(i[1],a)
i[2]|=t}else n[e]=[r,a,t]}for(var r in de){var a=de[r]
var t=a.from_server
r=Number(r)
var i=he[r]
if(!i)(i=he[r]=new X).data.fill(Q)
var o=false
for(var s=0;s<a.length;++s){var v=a[s]
var l=le[v]
var f=l.world_z1
for(var u=0;u<z;++u){var c=i.data[u]
if(c<=f){var _=f-q+1
var d=Q
var h=u+(q-1)*z
var p=-1
var E=l.data
if(E)for(p=q-1;p>=0;--p,h-=z){var g=E[h]
if(g&&g<ee){d=_+p
break}}var m=void 0
if(-1===p){if(c>=_)dirty(r,m=findNewZ(v,u,_),c,j)}else if((d=V(d,Q,Z))!==c){dirty(r,ie(d,c),te(d,c),d>c?K:j)
m=d}if(void 0!==m)if(t&&t[u]===m)i.data[u]=m
else{i.data[u]=m
o=true}}}}if(t)for(var T=0;T<z;++T){var A=i.data[T]
var S=t[T]
if(A===S)continue
var I=chunkIdFromVSZ(r,A)
var R=Boolean(le[I])
var O=chunkIdFromVSZ(r,S)
var D=Boolean(le[O])
if(R&&D)continue
if(!D&&S>A||!R&&D&&S<A){i.data[T]=S
dirty(r,ie(S,A),te(S,A),S>A?K:j)}else if(R&&!D&&S<A);else if(!R&&D&&S>A);else{W(!R&&!D&&S<A)
var L=findNewZ(I+Y,T,(ae(A/q)+1)*q)
if(L>S){S=L
i.data[T]=S
o=true}i.data[T]=S
dirty(r,ie(S,A),te(S,A),S>A?K:j)}}if(o){if(!e.zmap_data)e.zmap_data={}
e.zmap_data[r]=i.data}}de={}
var y
function dirty2(e,r,a,t){var i=e[r]
if(i){i[0]=ie(i[0],a)
i[1]=te(i[1],t)}else e[r]=[a,t]}if(n){var w=n
y={}
n=e.lighting_dirty={}
e.lighting_batch_id=$.batch_id
for(var N in w){var M=w[N]
N=Number(N)
var b=M[0]
var P=M[1]
var C=M[2]!==j
if(!C)dirty2(y,N,b,P)
if(b!==Q)b--
P++
for(var x=0;x<Se.length;++x){var k=N+Se[x]
dirty2(n,k,b,P)
if(C)dirty2(y,k,b,P)}}for(var F in y){var G=fe[F]
var U=y[F]
for(var B in G){var H=G[B]
if(H.chunk_z>=U[0]&&H.chunk_z<=U[1])H.light_need_init|=J}}}}function meshWorkerHandleIncoming(e,r){if(pe){zmapUpdate(e)
pe=false}var a=r.zmap_requests,t=r.mc2d_unsubs,i=r.hexome_choices,n=r.continents
if(i)M(i)
if(n)E(n)
if(a){if(!e.zmap_data)e.zmap_data={}
for(var o=0;o<a.length;++o){var s=a[o]
if(!e.zmap_data[s])if(!he[s]);else if(he[s]===me);else e.zmap_data[s]=he[s].data}}if(t)for(var v=0;v<t.length;++v){var l=t[v]
var f=ne(l/h)
var u=(l-f*h)*p+f*p*h
for(var c=0;c<p;++c)for(var _=0;_<p;++_){var d=u+_+c*h
if(he[d])delete he[d]}}}function meshWorkerDoMeshing(e,r){var a=r.chunk_id,t=r.ver_meshing,i=r.opts
if(a!==f){var n=le[a]
W(n&&n.ver_data)
n.ver_meshing=t
i.used_lighting=_e
i.need_offs=true
var o=Date.now()
if(n.data){i.liquid=false
d(n,e,i)}if(n.liquid){i.liquid=true
d(n,e,i)}if(i.lighting){e.lighting=true
e.light_torch=n.light_torch
e.light_sun=n.light_sun}if(i.shadow_buf)S(e)
e.mesh_time=Date.now()-o}}function meshWorkerSendBackLighting(e,r){if(r.is_last)if(!o(_e)){e.extra_lighting={}
for(var a in _e){var t=le[a]
W(t)
if(!t.light_sent&&!t.data&&!t.liquid&&!t.full&&(t.light_torch||t.light_sun)){t.light_sent=true
e.extra_lighting[a]={light_torch:t.light_torch,light_sun:t.light_sun}}}_e={}}}function mesh(e,r){if(Ee)return r(null)
Ae=null
var a={}
meshWorkerHandleIncoming(a,e)
meshWorkerDoMeshing(a,e)
meshWorkerSendBackLighting(a,e)
var t=[]
if(a.data)t.push(a.data.buffer)
if(a.alpha)t.push(a.alpha.buffer)
if(a.liquid)t.push(a.liquid.buffer)
if(a.shadow_buf)t.push(a.shadow_buf.buffer)
return r(a,t)}function meshBakeRules(e,r){g(e)
r()}function zmapGetDebugData(e,r){var a=e.vsid,t=e.idx
var i=he[a]
var n=i&&i.data[t]
if(i===me)n+=" (underground)"
r(n)}function handleMaxPropsPerChunk(e,r){m(e)
r()}function handleSetUnreleasedTiles(e,r){k()
r()}function meshWorkerBakingMeshFromRuleData(e){if(null===e.meshing){var r=e.filename,a=e.opts
var t=B(r,n({for_baking:true},a)).baked
W(t)
e.meshing=t}return e.meshing}function meshReload(){H(null)
H(null,true)}function startup(){$.addPreHandler("mesh_reset",meshResetPre)
$.addPreHandler("mesh",meshPre)
$.addHandler("mesh_reset",meshReset)
$.addHandler("mesh",mesh)
$.addHandler("mesh_bake_rules",meshBakeRules)
$.addHandler("zmap_debug",zmapGetDebugData)
$.addHandler("max_props_per_chunk",handleMaxPropsPerChunk)
$.addHandler("set_unreleased_tiles",handleSetUnreleasedTiles)
N()
w(meshReload)
A(meshWorkerBakingMeshFromRuleData)
t(function(){re({url_base:"",on_reload_cb:function on_reload_cb(){},create_vd_cb:function create_vd_cb(e){return new VoxelDataWorkerUtil(e)},net_disconnected_cb:function net_disconnected_cb(){return false}})})}},{"../common/globals":46,"../common/voxel_data_common.js":50,"../glov/client/webfs":58,"../glov/common/util":66,"../glov/common/verify":67,"../glov/common/vmath":68,"./continent":10,"./light_calc":17,"./mesh_calc":24,"./palette":26,"./proc_gen":29,"./proc_gen_biomes":30,"./task_sched_worker":40,"./tiles":41,"./voxel_data_xraw":43,assert:void 0}],26:[function(e,r,a){"use strict"
a.generateSwapKey=generateSwapKey
a.paletteGet=paletteGet
a.paletteGetOrLoad=paletteGetOrLoad
a.paletteIsSwapValid=paletteIsSwapValid
a.paletteRange=paletteRange
a.paletteSetMeshReloadCallback=paletteSetMeshReloadCallback
a.paletteStartup=paletteStartup
a.paletteSwap=paletteSwap
var l=e("assert")
var t=e("../glov/client/filewatch").filewatchOn
var i=e("../glov/client/webfs")
var v=i.webFSExists
var _=i.webFSGetFile
var n=i.webFSOnReady
var f=e("../glov/common/data_error").dataError
var u=e("../glov/common/util").clone
var s=e("../glov/common/verify")
var o=e("../glov/common/vmath").vec4
var c=e("./context").contextDebug
var d=e("./materials")
var h=d.INV_MATERIAL_NAME
var p=d.MATERIAL_CLASS
var E=d.MaterialClass
var g=e("./palette/ranges.json")
var m=e("./tiles")
var T=m.setMetalTints
var A=m.tileMapIdentityTinted
var S={}
function paletteGet(e){return S[e]}function swapKeyToNameAndSwaps(e){var r=e.split(";")
if(r.length>1){var i={}
r.slice(1).forEach(function(e){var r=e.split(","),a=r[0],t=r[1]
i[a]=t})
return[r[0],i]}return[e,null]}var I=o(1,0,1,1)
function paletteLoad(e){var r=_(e+".pal")
var a=r.length/3
var t=new ArrayBuffer(3*a*4)
var i=[I]
for(var n=0;n<a;++n){var o=new Float32Array(t,12*n,3)
for(var s=0;s<3;++s)o[s]=r[3*n+s]/255
i.push(o)}var v=g[e]||g.by_prefix[e.split("_")[0]]
if(v){i.tile_map=A(v.unlit||256,a)
var l=v.shiny
for(var f=0;f<l.length;++f){var u=l[f]
for(var c=u[0];c<=u[1];++c)i.tile_map.tile_override[c]=61}}S[e]=i}function paletteRange(e,r,a){if(!r)return null
var t=g[r]
if(t)return[S[t[0]],t[1],t[2]]
if("string"===typeof r){if(!(e=S[r])&&v(r+".pal")){paletteLoad(r)
e=S[r]}if(!e&&a&&v("generic_"+a+".pal"))if(!(e=S[r="generic_"+a])){paletteLoad(r)
e=S[r]}if(e)return[e,1,255]}if(c())l(false,"Missing palette range for "+JSON.stringify(r))
return null}function doSwap(e,r,a){if(s(r&&a)){var t=a[0]
var i=a[1]
for(var n=r[1];n<=r[2];++n){var o=i+n-r[1]
e[n]=t[o]
if(t.tile_map)e.tile_map.tile_override[n]=t.tile_map.tile_override[o]}}}function generateSwapKey(e,r){var a=e
var t=[]
for(var i in r)t.push(i+","+r[i])
t.sort()
if(t.length)a+=";"+t.join(";")
return a}function getSwapDestRange(e,r,a){var t
if(g[a])t=paletteRange(e,a)
else t=paletteRange(e,r+"_"+a,a)
return t}function paletteIsSwapValid(e,r,a){var t=paletteRange(e,r)
var i=getSwapDestRange(e,r,a)
return Boolean(t&&i)}function paletteSwap(e,r){var a=generateSwapKey(e,r)
if(S[a])return a
l(e)
var t=S[e]
l(t)
var i=t.slice(0)
i.tile_map=u(t.tile_map)
for(var n in r){var o=r[n]
var s=paletteRange(t,n)
if(!s)f('Encountered invalid palette source range: "'+n+'"')
var v=getSwapDestRange(t,n,o)
if(!v)f('Encountered invalid palette source range: "'+o+'"')
if(s&&v)doSwap(i,s,v)}S[a]=i
return a}function paletteGetOrLoad(e){var r=S[e]
if(r)return r
var a=swapKeyToNameAndSwaps(e),t=a[0],i=a[1]
if(i)paletteSwap(t,i)
else paletteLoad(e)
r=S[e]
l(r)
return r}var R
function paletteSetMeshReloadCallback(e){R=e}function paletteReload(){for(var e in S)if(!e.includes(";"))paletteLoad(e)
for(var r in S){var a=swapKeyToNameAndSwaps(r),t=a[0],i=a[1]
if(i){delete S[r]
paletteSwap(t,i)}}T(paletteGet("metal_tints"))
if(R)R()}function preprocessRanges(){for(var e in g)if(e.startsWith("MAT_")){var r=e.slice(4)
if(h[r])g[h[r]]=g[e]}for(var a in h){var t=h[a]
var i=p[t]
var n=E[i]
if(!i||!n)continue
n=n.toLowerCase()
var o=g[n]
if(!o)continue
var s=n+"_"+a.toLowerCase()
if(!v(s+".pal"))continue
if(!S[s])paletteLoad(s)
g[t]=[s,o[1],o[2]]}}function paletteStartup(){t(".pal",paletteReload)
n(function(){preprocessRanges()
paletteLoad("material")
paletteLoad("plant")
paletteLoad("character")
paletteLoad("metal_tints")
T(paletteGet("metal_tints"))})}},{"../glov/client/filewatch":53,"../glov/client/webfs":58,"../glov/common/data_error":61,"../glov/common/util":66,"../glov/common/verify":67,"../glov/common/vmath":68,"./context":9,"./materials":22,"./palette/ranges.json":27,"./tiles":41,assert:void 0}],27:[function(e,r,a){r.exports={skin:["character",233,240],hair:["character",241,244],eyes:["character",246,248],armor:["character",224,232],leather:["character",189,192],bones:["character",169,172],hollow:["character",165,168],detail:["character",161,164],metal:["material",1,8],generic:["character",185,188],metal_secondary:["character",229,232],metal_primary:["character",225,228],metal_detail:["character",221,224],torso_secondary:["character",213,216],torso_primary:["character",209,212],arms_secondary:["character",205,208],arms_primary:["character",201,204],legs_secondary:["character",197,200],legs_primary:["character",193,196],detail_secondary:["character",189,192],detail_primary:["character",185,188],MAT_LIGHT_WOOD:["material",89,96],MAT_RED_WOOD:["material",97,104],MAT_DARK_WOOD:["material",105,112],MAT_WOOD:["material",81,88],MAT_ANY:["material",81,88],MAT_FLINT:["material",9,16],MAT_ROCK:["material",57,64],MAT_STONE:["material",73,80],MAT_FANCY_STONE:["material",65,72],MAT_GOLD:["material",1,8],MAT_IRON:["material",9,16],MAT_REGULAR:["material",9,16],MAT_AETHERSTEEL:["material",17,24],MAT_SUPER:["material",17,24],dry:["plant",0,250],MAT_ANY_INGREDIENT:["plant",7,8],MAT_BREAD:["plant",152,153],MAT_RED_BERRY:["plant",51,52],MAT_BLUE_BERRY:["plant",55,56],MAT_YELLOW_BERRY:["plant",53,54],MAT_BROWN_MUSHROOM:["plant",3,4],MAT_LUMINESCENT_MUSHROOM:["plant",249,250],MAT_RED_MUSHROOM:["plant",52,53],MAT_CORAL_MUSHROOM:["plant",115,116],MAT_LABEL:["plant",26,27],MAT_HOT:["plant",52,53],MAT_PUNGENT:["plant",64,65],MAT_SAVORY:["plant",69,70],MAT_CARROT:["plant",34,35],MAT_PUMPKIN:["plant",83,84],MAT_TOMATO:["plant",57,58],MAT_CORN:["plant",54,55],MAT_STARFISH:["plant",34,35],MAT_ANEMONE:["plant",55,56],MAT_CORAL_POWDER:["plant",164,165],MAT_SUGAR:["plant",153,154],MAT_FLOUR:["plant",154,155],MAT_RED:["plant",113,114],MAT_ORANGE:["plant",34,35],MAT_YELLOW:["plant",53,54],MAT_GREEN:["plant",12,13],MAT_BLUE:["plant",55,56],MAT_PURPLE:["plant",69,70],plant:{shiny:[[233,240]],unlit:249},character:{shiny:[[217,232]],unlit:249},material:{shiny:[[1,40],[221,223]],unlit:249},by_prefix:{metal:{shiny:[[1,8]]}}}},{}],28:[function(e,r,a){"use strict"
a.priorityQueueCreate=priorityQueueCreate
function FastPriorityQueue(){this.array=[]
this.size=0}FastPriorityQueue.prototype.add=function(e){var r=this.size
this.array[this.size]=e
this.size+=1
var a
var t
while(r>0){t=this.array[a=r-1>>1]
if(e.score>=t.score)break
this.array[r]=t
r=a}this.array[r]=e}
FastPriorityQueue.prototype._percolateUp=function(e,r){var a=this.array[e]
var t
var i
while(e>0){i=this.array[t=e-1>>1]
if(!r&&!(a.score<i.score))break
this.array[e]=i
e=t}this.array[e]=a}
FastPriorityQueue.prototype._percolateDown=function(e){var r=this.size
var a=this.size>>>1
var t=this.array[e]
var i
var n
var o
while(e<a){o=this.array[i=1+(e<<1)]
if((n=i+1)<r)if(this.array[n].score<o.score){i=n
o=this.array[n]}if(!(o.score<t.score))break
this.array[e]=o
e=i}this.array[e]=t}
FastPriorityQueue.prototype._removeAt=function(e){if(e>this.size-1||e<0)return
this._percolateUp(e,true)
return this.pop()}
FastPriorityQueue.prototype.remove=function(e){for(var r=0;r<this.size;r++)if(this.array[r]===e){this._removeAt(r)
return true}return false}
FastPriorityQueue.prototype.pop=function(){if(0===this.size)return
var e=this.array[0]
if(this.size>1){this.array[0]=this.array[--this.size]
this._percolateDown(0)}else--this.size
return e}
function priorityQueueCreate(){return new FastPriorityQueue}},{}],29:[function(e,r,a){"use strict"
a.deepestOreFromWorldPos=deepestOreFromWorldPos
a.gen=gen
a.getFlatOreType=getFlatOreType
a.getVerticalSliceMapData=void 0
a.handleHexomeChoices=handleHexomeChoices
a.initPhase40=void 0
a.onZMap=onZMap
a.oreFromChunkPos=oreFromChunkPos
a.oreLowestStoneTier=oreLowestStoneTier
a.renderDetail=renderDetail
a.seedWorld=seedWorld
a.setFlatOreType=setFlatOreType
a.startup=startup
a.stoneTierFromPos=stoneTierFromPos
var Le=e("assert")
var t=e("../glov/common/rand_alea").mashString
var o=e("../glov/common/rand_fast").randSimpleSpatial
var i=e("../glov/common/util")
var Q=i.clamp
var J=i.lerp
var s=i.mod
var n=e("../glov/common/vmath")
var v=n.ivec3
var $=n.unit_vec
var l=n.v2distSq
var f=n.v2normalize
var u=n.v2sub
var c=n.v3addScale
var _=n.v3copy
var ye=n.v3set
var d=n.vec1
var h=n.vec2
var m=n.vec3
var p=n.vec4
var E=e("../common/globals")
var we=E.CHUNK_SIZE
var Ne=E.CS2
var g=E.ID2
var T=E.ID_FACTOR
var A=E.MEGACHUNK_SIZE
var S=e("../common/materials_common").Mat
var I=e("../common/voxel_data_common")
var Me=I.voxel_data_mem_tracker
var be=I.VoxelDataBase
var R=I.ZMap
var O=I.ZMAP_UNDERGROUND
var D=I.ZMAP_UNKNOWN
var L=e("./biome_details")
var y=e("./continent").continentSeed
var w=e("./line2d").ptLineDistSq
var ee=e("./proc_gen_biomes")
var N=e("./proc_gen_biomes")
var Pe=N.biome_noise
var re=N.calcBlendWeightsVS
var M=N.choiceDataSet
var b=N.getElevationEstimate
var ae=N.getParam
var Ce=N.getVerticalSlice
var te=N.getVerticalSliceById
var P=N.getVerticalSliceWorldPos
var xe=N.initPhase60
var ie=N.world_noise
var ke=N.worldStoneType
var C=e("./proc_gen_constants")
var Fe=C.PROP_1x1x1
var ne=C.SNOW_ELEVATION
var oe=C.SNOW_VARIATION
var x=e("./proc_gen_details")
var k=x.detailGenGetHighest
var Ge=x.detailGenLocal
var F=x.detailGenSeed
var G=x.detailStartup
var U=e("./proc_gen_hydro")
var se=e("./proc_gen_hydro").initPhase37
var B=e("./proc_gen_shared")
var Ue=B.intNoise
var Be=B.phase_counts
var He=B.phase_timing
var We=e("./rand_seed")
var H=e("./stone_tiers")
var W=H.ORE_DISTRO
var V=H.ORE_FREQ
var Ve=H.STONE_TIER_DEPTH
var q=H.STONE_TIER_DISTRO
var z=e("./tiles")
var Y=z.TILE_INTANGIBLE
var K=z.TILE_NON_OPAQUE
var qe=z.TILE_PROP_BASE
var ve=z.TILE_SNOW
var j=z.TILE_STONE
var ze=z.TILE_WATER
var le=Math.ceil,X=Math.floor,fe=Math.max,Ye=Math.min,ue=Math.PI,Ke=Math.round,Z=Math.sqrt,ce=Math.tan,_e=Math.atan2
var de=10
var he=1
var pe=3
var Ee=20
var ge=.05
var me=.2
var Te=1.57
var Ae=110
var Se=.005
var Ie=.01
var Re
var Oe=true
var De
var je=S.GOLD
function setFlatOreType(e,r){je=e
null==r||r()}function getFlatOreType(){return je}function seedWorld(e){Oe="flat"===e.world_type
De=t("ore"+e.seed)
ee.seedWorld(e)
L.seedWorld(e)
U.seedWorld(e)
y(e)
F(e)
Re={}}var Xe=3e4
var Ze
function cleanupExtraChunks(){profilerStart("cleanupExtraChunks")
Ze=null
var e=Date.now()-Xe
var r=true
for(var a in Re)if(Re[a].alloc_time<e)delete Re[a]
else r=false
if(!r)extraChunkCleanupSchedule()
profilerStop("cleanupExtraChunks")}function extraChunkCleanupSchedule(){Ze=setTimeout(cleanupExtraChunks,Xe/2)}function seedPlants(e){return e.seed+1007}var Qe=-3
var Je=10
var $e=.1
var er=-1
var rr=-1
var ar=function(){var E=m()
var g=[]
return function pathDistFn(e,r){var a=-Infinity
var t=0
var i=0
var n=0
er=rr=-1
for(var o=0;o<r.length;++o){var s=r[o]
for(var v=0;v<s.length-1;++v){var l=g[n]
if(!l)l=g[n]=m()
var f=s[v]
var u=s[v+1]
w(l,f,u,e)
var c=J(l[0],f[4],u[4])
l[1]=c-Z(l[1])
if(l[1]>a){a=l[1]
t=l[2]=J(l[0],f[2],u[2])
i=c;++n
er=o
rr=v}else if(l[1]>a-Je){l[2]=J(l[0],f[2],u[2]);++n}}}if(n&&a<Qe){var _=t=0
var d=a-Je
while(n){var h=g[--n]
var p=h[1]-d
if(p>0){t+=(p*=$e)*h[2]
_+=p}}t/=_}ye(E,a,t,i)
return E}}()
var tr=function(){var o=p()
var s=h()
return function pathDirfn(e,r){if(-1===er)return o
var a=r[er]
var t=a[rr]
var i=a[rr+1]
var n=l(t,e)
u(s,i,t)
f(s,s)
o[0]=_e(s[0],s[1])
o[1]=n
o[2]=t[0]
o[3]=t[1]
return o}}()
var ir=.5*(Te-me)
var nr=.5*(me+Te)
var or=a.initPhase40=function(){var q=h()
var z=m()
var Y=d()
var K=[0,1,T,T+1]
var j=new Array(we*we)
var X=new Array(we*we)
var Z={}
Z.pos_world=h(0,0)
Z.dir=h(0,0)
return function initPhase40fn(e){if(e.phase>=40)return;++Be[40]
var r=Date.now()
e.phase=40
var a=[]
for(var t=0;t<e.hexomes_cont_mid.length;++t){var i=e.hexomes_cont_mid[t]
se(i)
if(i.hydro_paths)a=a.concat(i.hydro_paths)}var n={}
var o=0
for(var s=0;s<K.length&&o<=1;++s){var v=te(e.vsid+K[s]).origin_hexomes
for(var l=0;l<v.length;++l){var f=v[l]
if(n[f.uid])continue
n[f.uid]=true
o++}}if(1===o){Le.equal(e.origin_hexomes.length,1)
e.hexomes=e.origin_hexomes
e.blend_primary_hexome=e.hexomes[0]
e.blend_weights=$
e.hexomes_noisy=e.origin_hexomes
e.blend_primary_hexome_noisy=e.hexomes_noisy[0]
e.blend_weights_noisy=$
e.single_hexome=true}var u=e.blend_primary_hexome.water_level
Le(!e.map)
e.map=new Array(we)
e.max_z=-Infinity
e.max_solid_z=-Infinity
var c=0
for(var _=0;_<we;++_){q[1]=_
var d=e.map[_]=new Array(we)
for(var h=0;h<we;++h){var p=d[q[0]=h]={}
re(e,q,true)
j[c]=e.blend_primary_hexome_noisy.params.local_func
var E=e.blend_pos_world
var g=Ke(ee.getElevation(e))
p.h=g
p.base=e.last_base_elevation
p.surface=ae(e,null,"surface",true)
var m=fe(0,Ke(ae(e,Y,"surface_depth",true)[0]))
p.ground=ae(e,null,"ground",false)
ae(e,z,"ground_depth",true)
var T=.5+.5*ie[3].noise2D(E[0]*Ie,E[1]*Ie)
var A=.5+.5*ie[3].noise2D(E[0]*ge,E[1]*ge)
var S=ne+A*oe
if(p.h>S){p.surface=ve
m=he+Ke(pe*Ye(1,(p.h-S)/Ee))}p.surface_h=g-m
p.ground_h=p.surface_h-fe(0,Ke(z[0]+z[1]*T))
p.water_level=u
var I=ar(E,a)
var R=p.hydro_pen=I[0]
var O=nr+ir*ie[4].noise2D(E[0]*Se,E[1]*Se)
var D=0
if(R>0){var L=1-Ye(R/15,1)
O=L*O+(1-L)*me}else{D=Q(-R/Ae*1.2-.2,0,1)
O=J(D,O,Te)}var y=ce(O)
var w=le(R*y)
var N=Ke(I[1])-1
var M=fe(N,u)
var b=M-w
var P=X[c]=void 0
if(e.blend_primary_hexome_noisy.river_mouth){var C=tr(E,a)
Z.pos_world=E
Z.dir=C
var x=fe(60-2*(p.surface_h-u),0)
if(P=Q(x/60,0,1)){var k=P
if(P<.5)k=0
var F=12
var G=Q(I[2]-R,0,F)/F
var U=k*ee.riverDeltaHeight(Z)
b=Ke(fe(U*=G,-1)+(M-w*(1.1-P)))}}if(w>=0){if(M>u){p.water_level=M
p.h=b}else if(p.h>b){p.h=b
if(e.blend_primary_hexome_noisy.river_mouth&&P)X[c]=ee.riverDeltaSmoothNoise}}else{if(-(R+.5)<de)if(e.blend_primary_hexome_noisy.river_mouth&&P)X[c]=ee.riverDeltaSmoothNoise
O=J(D,O=.25*(O+3*ue/4),Te)
var B=ce(O)
var H=Ye(N,Ke(N+1+(R+.5)*B))
if(p.h<H&&M>u)p.h=H
else if(b<p.h)p.h=b}e.max_z=fe(e.max_z,p.water_level,p.h)
e.max_solid_z=fe(e.max_solid_z,p.h)
c++}}for(var W=c=0;W<we;++W)for(var V=0;V<we;++V){if(j[c])j[c](e,V,W)
if(X[c])X[c](e,V,W)
c++}e.max_z++
e.max_solid_z++
He[40]+=Date.now()-r}}()
var sr
function onZMap(e){sr=e}function renderDetail(e){if(!e.rendered){e.rendered=true
e.vd=e.detail_type.gen(e)
Le(e.vd)
_(e.size,e.vd.size)}}a.getVerticalSliceMapData=function(){var a=h()
return function getVerticalSliceMapDataFn(e){var r=P(e)
u(a,e,r.pos_world)
or(r)
return r.map[a[1]][a[0]]}}()
function oreLowestStoneTier(e){var r=W.indexOf(e)
if(-1===r)return-1
for(var a=0;a<q.length;++a)if(-1!==q[a][1].indexOf(r)){var t=q[a][0]
if(t<0)return 0
var i=Ve.indexOf(t)
Le(-1!==i)
return i+1}return-1}var vr=m()
var lr=m(we/2,we/2,0)
function oreFromChunkPos(e){if(Oe){if(-1===je)return W[s(e[0]+e[1]+e[2],W.length-1)+1]
return je}var r=o(De,Ke(e[0]*V),Ke(e[1]*V),0)
c(vr,lr,e,we)
var a=b(vr)-vr[2]
var t=0
while(a>q[t+1][0])++t
var i=q[t][1]
var n=X(r*i.length)
if(n===i.length)--n
return W[i[n]]}function stoneTierFromPos(e){if(Oe)return 0
var r=Ke(b(e,true))-e[2]
var a=0
while(r>=Ve[a])++a
return a}function deepestOreFromWorldPos(e){var r=stoneTierFromPos(e)
var a=0
for(var t=0;t<=r;++t){var i=q[t][1]
if(i)for(var n=0;n<i.length;++n)a=fe(a,i[n])}return a}function liquidStableEstimate(e){var a=e.data,t=e.liquid
function solid(e){if(t[e])return true
var r=a[e]
if(r&&r<Y)return true
return false}var r=0
for(var i=0;i<16;++i)for(var n=0;n<16;++n)for(var o=0;o<16;++o,++r){if(!t[r])continue
if(o>0&&!solid(r-1))return false
if(o<15&&!solid(r+1))return false
if(n>0&&!solid(r-16))return false
if(n<15&&!solid(r+16))return false
if(i>0&&!solid(r-256))return false}return true}function handleHexomeChoices(e){for(var r=0;r<e.length;++r){var a=e[r]
for(var t in a)M(t,a[t])}}function liquidQuickUpdate(e){var r=e.data
var a=e.liquid
if(!r||!a)return
for(var t=0;t<we;++t)for(var i=0;i<we;++i){var n=i+t*we
var o=-1
for(var s=0;s<we;++s){var v=n+s*Ne
if(a[v]){if(-1!==o){a[o]=a[v]
a[v]=0
o+=Ne}}else if(!r[v]){if(-1===o)o=v}else o=-1}}}function topTile(e){if(e.surface_tile)return e.surface_tile
if(e.h>e.surface_h)return e.surface
if(e.h>e.ground_h)return e.ground
return j}var fr=function(){var Oe=m()
var De=We.createFast(0)
return function initPhase90fn(e){var r=Date.now();++Be[90]
var a=new be(e.pos[0],e.pos[1],e.pos[2],e.chunk_id,null,Me)
var t=a.pos_world
var i=Ce(a.pos)
xe(i)
var n=t[2]
De.reseed(a.chunk_id+i.seed)
if(n<=i.max_z){var o=false
var s=n+we
var v=i.map
var l=true
var f=true
Le(!a.data)
var u=null
var c=0
for(var _=0;_<we;++_){var d=v[_]
for(var h=0;h<we;++h){var p=d[h]
var E=p.h,g=p.surface,m=p.surface_h,T=p.surface_tile,A=p.ground,S=p.ground_h,I=p.water_level,R=p.base
if(n>E&&n>I){if(n===E+1)o=true
f=l=false
continue}if(s>=E)o=true
if(!u){a.alloc()
u=a.data}if(I>E)if(!a.liquid)a.alloc(true)
var O=_*we+h
var D=Ke(R)
for(var L=0;L<we;++L){var y=n+L
if(y>E&&y>I){f=l=false
break}var w=void 0
var N=false
if(y>E){w=ze
N=true
l=false}else if(y===E&&T)w=T
else if(y>m)w=g
else if(y>S)w=A
else{var M=De.random()
var b=D-y
while(b>=Ve[c])++c
while(c>0&&b<Ve[c-1])--c
w=ke(t[0]+h,t[1]+_,y+5*M-2.5,c)}if(N)a.liquid[O]=w
else u[O]=w
O+=Ne}}}if(o){var P=i.plants
var C=We.createGood(seedPlants(i))
for(var x=0;x<P.length;++x){var k=P[x],F=k.weight,G=k.plant
var U=G.id,B=G.freq,H=G.over,W=G.chance,V=G.offs,q=G.attr1_list,z=G.attr2,Y=G.attr3_list,K=G.size,j=G.underwater_only
if(!K)K=Fe
var X=G.min
var Z=G.max
var Q=X+Ue(Pe[0],i.pos_world,B,V,Z-X+1)
if(Q<=0)continue
W*=F
var J=K[0]
var $=K[1]
var ee=K[2]
e:for(var re=0;re<Q;++re){if(C.random()>W)continue
var ae=C.range(we-J+1)
var te=C.range(we-$+1)
var ie=C.range(4)
var ne=Y?Y[C.range(Y.length)]:void 0
var oe=q?q[C.range(q.length)]:void 0
var se=Infinity
for(var ve=0;ve<$;++ve)for(var le=0;le<J;++le){var fe=v[te+ve][ae+le].h
se=Ye(se,fe)}if(se<n-1||se+ee>=s)continue
if(!(ae&&v[te][ae-1].h===se||te&&v[te-1][ae].h===se||ae<we-J&&v[te][ae+J].h===se||te<we-$&&v[te+$][ae].h===se))continue
se++
if(!u){a.alloc()
u=a.data}ye(Oe,ae,te,se-n)
var ue=Oe[2]*Ne+Oe[1]*we+Oe[0]
for(var ce=0;ce<ee;++ce)for(var _e=0;_e<$;++_e)for(var de=0;de<J;++de){var he=ue+de+_e*we+ce*Ne
var pe=a.liquid&&a.liquid[he]
if(u[he]||!j&&pe||j&&!pe)continue e}for(var Ee=0;Ee<$;++Ee)for(var ge=0;ge<J;++ge)if(!H[topTile(v[te+Ee][ae+ge])])continue e
if(!a.props)a.props={}
a.props[ue]={id:U,rot:ie,attr1:oe,attr2:z,attr3:ne,size:K}
for(var me=0;me<ee;++me)for(var Te=0;Te<$;++Te)for(var Ae=0;Ae<J;++Ae)u[ue+Ae+Te*we+me*Ne]=qe+Ae+Te+me}}}a.full=l
if(a.liquid)a.liquid_stable=f||liquidStableEstimate(a)}Ge({vd:a,vs:i,non_spatial_rand:De})
var Se=a.props
if(Se)for(var Ie in Se){var Re=Se[Ie]
Le(Re.size)
Le(Re.size[0]&&Re.size[1]&&Re.size[2])
Re.proc_genned=true}if(a.liquid)liquidQuickUpdate(a)
He[90]+=Date.now()-r
return a}}()
var ur=v()
function calcZMap(e,r){++Be.zm
var a=Date.now()
var t=new R
var i=t.data
var n=e.max_solid_z
ur[0]=e.pos_world[0]
ur[1]=e.pos_world[1]
ur[2]=n
n=fe(n,k(ur))
var o=X((n+we-1)/we)
var s=X(e.max_solid_z/we)-8
var v={}
var l=(v[r.pos[2]]=r).pos[0]+r.pos[1]*T
for(var f=0;f<Ne;++f){var u=D
e:for(var c=o;c>s;--c){var _=v[c]
if(!_){_=v[c]=fr({pos:[r.pos[0],r.pos[1],c],chunk_id:l+c*g});(Re[_.chunk_id]=_).alloc_time=a
if(!Ze)extraChunkCleanupSchedule()}var d=_.data
if(!d)continue
for(var h=we-1;h>=0;--h){var p=d[f+h*Ne]
if(!p)continue
if(p<=K){u=c*we+h
break e}}}i[f]=u}sr(e.vsid,t)
He.zm+=Date.now()-a}function gen(e){var r=Re[e.chunk_id]
if(r){delete Re[e.chunk_id]
return r}var a=Date.now();++Be[100]
r=fr(e)
if(sr&&!e.has_zmap){var t=Ce(r.pos)
if(!t.have_zmap)if(r.pos[2]>=t.max_solid_z/we+A/2);else if(r.pos[2]>t.max_solid_z/we-A/2){t.have_zmap=true
calcZMap(t,r)}else if(!t.have_zmap_prelim){t.have_zmap_prelim=true
sr(t.vsid,O)}}He[100]+=Date.now()-a
return r}function startup(){ee.startup()
G()}},{"../common/globals":46,"../common/materials_common":48,"../common/voxel_data_common":50,"../glov/common/rand_alea":64,"../glov/common/rand_fast":65,"../glov/common/util":66,"../glov/common/vmath":68,"./biome_details":6,"./continent":10,"./line2d":18,"./proc_gen_biomes":30,"./proc_gen_constants":31,"./proc_gen_details":32,"./proc_gen_hydro":33,"./proc_gen_shared":34,"./rand_seed":36,"./stone_tiers":39,"./tiles":41,assert:void 0}],30:[function(a,e,n){"use strict"
n.BlendWeightContext=BlendWeightContext
n.RFLOW_UNDERWATER=n.NOISE_DETAIL_IDX=n.NOISE_CUSTOM_IDX=void 0
n.VerticalSlice=VerticalSlice
n.calcBlendWeights=n.biome_noise=void 0
n.calcBlendWeightsVS=calcBlendWeightsVS
n.choiceDataSet=choiceDataSet
n.flushVerticalSlices=flushVerticalSlices
n.getChunkTintColor=getChunkTintColor
n.getContinentIDsForPos=getContinentIDsForPos
n.getElevation=n.getDetailsVersion=void 0
n.getElevationEstimate=getElevationEstimate
n.getHexome=getHexome
n.getHexomeExact=getHexomeExact
n.getHexomeIDsFromChunkPos=n.getHexomeIDExact=void 0
n.getParam=getParam
n.getVSTintColors=n.getVSElevAndTile=void 0
n.getVerticalSlice=getVerticalSlice
n.getVerticalSliceById=getVerticalSliceById
n.getVerticalSliceWorldPos=getVerticalSliceWorldPos
n.handleMC2DUnsub=handleMC2DUnsub
n.initPhase50=void 0
n.initPhase60=initPhase60
n.onHexomeChoice=onHexomeChoice
n.procGenDoLODs=procGenDoLODs
n.rflow_cache=void 0
n.riverDeltaHeight=riverDeltaHeight
n.riverDeltaSmoothNoise=riverDeltaSmoothNoise
n.sampleUniformNoise3D=sampleUniformNoise3D
n.seedWorld=seedWorld
n.setLODMode=setLODMode
n.startup=startup
n.vertical_slices=void 0
n.worldStoneType=worldStoneType
n.world_noise3D=n.world_noise=void 0
var X=n.biome_noise=new Array(5)
var o=n.world_noise=new Array(10)
var s=n.world_noise3D=new Array(1)
n.NOISE_DETAIL_IDX=5
n.NOISE_CUSTOM_IDX=6
var _=n.RFLOW_UNDERWATER=99
var Z=a("assert")
var E=a("../glov/client/hsv").hsvToRGB
var u=a("../glov/common/rand_alea").mashString
var v=a("../glov/common/rand_fast").randSimpleSpatial
var r=a("../glov/common/util")
var R=r.clamp
var d=r.isPowerOfTwo
var l=r.lerp
var f=r.nop
var C=r.ridx
var t=a("../glov/common/vmath")
var x=t.unit_vec
var c=t.v2add
var Q=t.v2addScale
var k=t.v2distSq
var J=t.v2floor
var i=t.v2length
var $=t.v2scale
var h=t.v2set
var ee=t.v2sub
var re=t.v3add
var ae=t.v3scaleFloor
var te=t.v3sub
var p=t.vec2
var ie=t.vec3
var g=t.zero_vec
var m=a("open-simplex-noise").makeNoise3D
var T=a("simplex-noise")
var A=a("../common/globals")
var ne=A.CHUNK_SIZE
var oe=A.ID2
var se=A.ID_FACTOR
var O=A.MEGACHUNK_SIZE
var ve=A.MEGACHUNK_VOXEL_SIZE
var S=a("../common/waygate_common").FLAT_SEED_EMPTY
var le=a("./biome_details")
var I=a("./biome_types")
var D=I.BIOME_BY_ID
var L=I.BIOME_PARAM_TYPE
var y=I.BIOMES
var w=I.setupFlat
var N=I.TYPE_ARR
var M=I.TYPE_NON_INTERP
var b=a("./context")
var P=b.contextThreadName
var F=b.getAccessPrerelease
var G=a("./continent")
var U=G.continentGet
var B=G.continentGetID
var H=G.continentGetIDs
var W=G.continentReady
var fe=a("./detail_gen_rendered").renderedDetailGen
var V=a("./proc_gen")
var q=a("./proc_gen").oreFromChunkPos
var z=a("./proc_gen_constants")
var Y=z.C_HILLS
var K=z.C_MOUNTAINS
var j=z.C_PLAINS
var ue=z.C_RIVER_DELTA
var ce=z.C_WATER
var _e=z.HEX_HEIGHT
var de=z.HEX_WIDTH
var he=z.SKEW_X
var pe=z.SNOW_ELEVATION
var Ee=z.SNOW_VARIATION
var ge=z.STONE_FREQ_XY
var me=z.STONE_FREQ_Z
var Te=a("./proc_gen_details").DETAILS_CURRENT_VERSION
var Ae=a("./proc_gen_shared")
var Se=Ae.intNoise
var Ie=Ae.neighbor_id_offs
var Re=Ae.phase_counts
var Oe=Ae.phase_timing
var De=a("./rand_seed")
var Le=a("./tiles")
var ye=Le.MAT_METAL_TINT
var we=Le.NUM_STONES
var Ne=Le.STONES_BY_TIER
var Me=Le.TILE_CORAL1
var be=Le.TILE_DIRT
var Pe=Le.TILE_GRASS
var Ce=Le.TILE_SAND
var xe=Le.TILE_SNOW
var ke=Le.TILE_STONE_DARK
var Fe=Le.TILE_STONE_LIGHT
var Ge=Le.TILE_STONE_RED
var Ue=Le.TILE_TINT_GRASS
var Be=Le.TILE_TINT_ORE
var He=Le.TILE_WATER
var We=Math.abs,Ve=Math.atan2,qe=Math.ceil,ze=Math.floor,Ye=Math.max,Ke=Math.min,je=Math.round,Xe=Math.sqrt,Ze=Math.cos,Qe=Math.sin
var Je
var $e
var er
var rr
var ar
var tr
var ir
var nr
var or
var sr
var vr
var lr=false
var fr=1e-4
var ur=[.005,.25]
var cr=[25,7]
var _r
var dr
var hr
var pr
var Er
var gr=false
function setLODMode(){gr=true}var mr=true
function procGenDoLODs(){return mr}function sampleRidgeNoise(e,r,a,t){return 1-We(o[e].noise2D(a*r,t*r))}function sampleNoise(e,r,a,t){return o[e].noise2D(a*r,t*r)}function mountainsHeight(e){var r=e.pos_world[0]
var a=e.pos_world[1]
var t
t=50*sampleRidgeNoise(3,.005,r,a)
return(t+=5*sampleRidgeNoise(4,.02,r,a))-10}function spiral(e,r){var a=i([e,r])
var t=Ve(r,e)
return Qe(100*(Xe(a)-.02*t-.3))}function reefHeight(e){var r=e.pos_world[0]
var a=e.pos_world[1]
var t
var i=sampleNoise(3,.001,r,a)
var n=sampleNoise(4,.001,r,a)
t=10*spiral(sampleNoise(3,.001,r+500*i,a+500*n),sampleNoise(4,.001,r+500*i,a+500*n))
t*=sampleNoise(3,.002,r,a)
return(t+=5*sampleRidgeNoise(3,.01,r,a))+20*sampleNoise(3,1/600,r+i,a+n)}function spikyHeight(e){var r=e.pos_world[0]
var a=e.pos_world[1]
var t
t=sampleNoise(2,.05,r,a)
if((t-=5*sampleNoise(1,.01,r,a))>0){var i
var n
var o
n=10*sampleNoise(1,.05,r,a)
o=10*sampleNoise(2,.05,r,a)
i=sampleNoise(2,.05,r+=n,a+=o)
i-=5*sampleNoise(1,.01,r,a)
t*=We(i*i/2*sampleNoise(2,.005,r,a))}return t}function shallowsSpikyHeight(e){return spikyHeight(e)-20}function shallowsSpikyReef(e,r,a){var t=e.map[a][r]
e.pos_world[0]+=r
e.pos_world[1]+=a
if(shallowsSpikyHeight(e)>-15){if(getNeighbourCount(r,a,e,t.h)>.5){t.surface_depth=1
t.surface_h=t.h-1}}else{t.surface_depth=1
t.surface_h=t.h-1}e.pos_world[0]-=r
e.pos_world[1]-=a}var Tr=p(0,0)
function rotate(e,r){var a=e[0]
Tr[0]=e[2]
Tr[1]=e[3]
ee(r,r,Tr)
var t=r[0]*Ze(a)-r[1]*Qe(a)
var i=r[0]*Qe(a)+r[1]*Ze(a)
return h(Tr,t,i)}var Ar=p()
var Sr=p()
function riverDeltaHeight(e){var r=e.pos_world[0]
var a=e.pos_world[1]
var t
t=15*sampleNoise(1,1/30,r,a)
a+=15*sampleNoise(2,1/30,r,a)
var i
Sr[0]=r+=t
Sr[1]=a
if(e.dir){(Ar=rotate(e.dir,Sr))[0]*=10
i=10*sampleNoise(3,.005,l(.6,r,Ar[0]),l(.6,a,Ar[1]))}else{i=10*sampleNoise(3,.005,r,a);--i}return i}var Ir
function getNeighbourCount(e,r,a,t){var i=0
var n=9
for(var o=-1;o<=1;++o){if(r+o<0||r+o>ne-1){n-=3
continue}var s=a.map[r+o]
for(var v=-1;v<=1;++v){var l=s[e+v]
if(0===v&&0===o||e+v<0||e+v>ne-1){n--
continue}if(l.h===t)i++}}Ir=8!==n
return i/n}function deltaKernel(e,r){if(r<e.h-1)--e.h
if(r>e.h+1)e.h+=1}function mountainKernel(e,r,a,t){if(r===e.h&&e.surface!==xe){e.surface_h=e.h-1
e.surface=a
e.ground_h=e.h-t}}function reefKernel(e,r,a,t){if(r>=e.h-1&&r<=e.h+1){e.surface_h=e.h-1
e.surface=a}}function grassFire(e,r,a,t,i,n){var o=e[a][r].h
if(r>0)t(e[a][r-1],o,i,n)
if(r<ne-1)t(e[a][r+1],o,i,n)
if(a>0)t(e[a-1][r],o,i,n)
if(a<ne-1)t(e[a+1][r],o,i,n)}function riverDeltaSmoothNoise(e,r,a){grassFire(e.map,a,r,deltaKernel)}function aboveWaterLine(e,r,a){return e.h>=e.water_level-2*v(rr,r,a,0)}function corallyReef(e,r,a){var t=e.pos_world[0]+r
var i=e.pos_world[1]+a
var n=e.map[a][r]
var o
var s
o=sampleNoise(1,.1,t,i)
s=sampleNoise(2,.05,t,i)
if(getNeighbourCount(r,a,e,n.h)<.5&&o<.7&&s<.7){n.surface_h=n.h-1
n.surface=Me}else grassFire(e.map,r,a,reefKernel,Ce,2)
if(aboveWaterLine(n,t,i)){n.surface=Ce
n.ground=be}}function grassyMountain(e,r,a){var t=e.map[a][r]
var i=e.pos_world[0]
var n=e.pos_world[1]
var o
var s
var v
if(t.surface!==xe){var l=sampleRidgeNoise(3,1/80,i=e.pos_world[0]+r,n=e.pos_world[1]+a)
o=13*sampleRidgeNoise(1,.05,i,n)
s=10*sampleRidgeNoise(2,.05,i,n)
if((v=sampleRidgeNoise(3,.1,i+=o,n+=s))<.4&&l<.4){t.surface=Fe
t.surface_h=t.h-1}else if(v<.6&&l<.4){t.surface=ke
t.surface_h=t.h-1}}var f=getNeighbourCount(r,a,e,t.h)
o=13*sampleRidgeNoise(1,1/30,i=e.pos_world[0]+r,n=e.pos_world[1]+a)
s=10*sampleRidgeNoise(2,1/30,i,n)
v=sampleRidgeNoise(3,1/30,i+=o,n+=s)
i=e.pos_world[0]
n=e.pos_world[1]
e.pos_world[0]=i+r
e.pos_world[1]=n+a
var u=mountainsHeight(e)
e.pos_world[0]=i
e.pos_world[1]=n
if(u<20&&v>.95&&f<.6&&t.surface!==xe){t.surface_h=t.h-1
t.surface=Ge}if(f>.6&&t.surface!==xe&&u<40){t.surface_h=t.h-1
t.ground_h=t.h-2
t.surface=be
grassFire(e.map,r,a,mountainKernel,be,2)
if(f>.7&&t.h<pe+50*(sampleRidgeNoise(1,1/30,e.pos_world[0]+r,e.pos_world[1]+a)-.5)){t.surface_h=t.h-1
t.ground_h=t.h-2
t.surface=Pe
grassFire(e.map,r,a,mountainKernel,Pe,2)}}else if(f<.15&&t.surface===xe){i=e.pos_world[0]+r
n=e.pos_world[1]+a
if(v>.6){t.surface_h=t.h
t.ground_h=t.h}}}var Rr=[Ge,be]
function dirtyDesert(e,r,a){var t=e.map[a][r]
if(t.surface!==Ce)return
var i=e.pos_world[0]+r
var n=e.pos_world[1]+a
if(sampleNoise(1,1,i,n)<-.9)if(1===getNeighbourCount(r,a,e,t.h)&&!Ir){var o=ze(v(rr,i,n,0)*Rr.length)
t.surface_tile=Rr[o]}}function hexomeMountainSpireHeight(e){return e.w0*e.w0*e.w0*140}function cliffsHeight(e){var a=e.pos_world[0]
var t=e.pos_world[1]
function sample(e,r){return r[0]*(.5+.5*o[e].noise2D(a*r[1],t*r[1]))}var r=e.hexome
var i=Ke(sample(0,[1,.025]),sample(1,[1,.025]))
return(.25+.25*r.biome_param)*(.5*r.cliff_height*i*i+.125*r.cliff_height*We(o[2].noise2D(a/16,t/16)))}function sampleNoises(e,r,a){var t=0
for(var i=0;i<r.length;++i){var n=r[i]
if(n)t+=n*(.5+.5*o[i].noise2D(e[0]*a[i],e[1]*a[i]))}return t}function genericHeight(e){var r=e.hexome
return sampleNoises(e.pos_world,r.params.noise_weights,r.params.noise_periods)}var Or=[12,-3]
var Dr=[.025,1/8]
function reefBlend(e,r){return R(4*sampleNoise(2,.01,e,r)+.5*sampleNoise(3,.1,e,r)+.25,0,1)}function reefMassHeight(e){var r=e.pos_world
var a=genericHeight(e)
var t=sampleNoises(r,Or,Dr)
return l(reefBlend(r[0],r[1]),a,t)}function reefMassLocal(e,r,a){var t=e.pos_world[0]+r
var i=e.pos_world[1]+a
var n=reefBlend(t,i)
var o=e.map[a][r]
if(aboveWaterLine(o,t,i)){o.surface=Ce
o.ground=be}else if(n<.25)o.surface=Ce
else o.surface=Me}function hexomeHillHeight(e){return genericHeight(e)+40*e.w0}var Lr={genericHeight:genericHeight,mountainsHeight:mountainsHeight,reefHeight:reefHeight,corallyReef:corallyReef,reefMassHeight:reefMassHeight,reefMassLocal:reefMassLocal,cliffsHeight:cliffsHeight,grassyMountain:grassyMountain,riverDeltaHeight:riverDeltaHeight,riverDeltaSmoothNoise:riverDeltaSmoothNoise,spikyHeight:spikyHeight,shallowsSpikyHeight:shallowsSpikyHeight,shallowsSpikyReef:shallowsSpikyReef,hexomeHillHeight:hexomeHillHeight,hexomeMountainSpireHeight:hexomeMountainSpireHeight,dirtyDesert:dirtyDesert}
function VeriticalSlices(){}function flushVerticalSlices(){n.vertical_slices=_r=new VeriticalSlices}function worldStoneType(e,r,a,t){var i=s[0](e*ge,r*ge,a*me)
var n=R(ze(i*we),0,we-1)
if("flat"===ar||"v1"===ar)t=0
return Ne[t%Ne.length][n]}var yr=new Float32Array([0,.001349,.001349,.008905,.010254,.027101,.037364,.05666,.094024,.083166,.17719,.099867,.277057,.109412,.386469,.114112,.500581,.114131,.614712,.108271,.722983,.099347,.82233,.082007,.904337,.05668,.961017,.028057,.989074,.009402,.998476,.001524])
var wr=16
function sampleUniformNoise3D(e,r,a){var t=s[0](e,r,a)
if((t=Ye(0,t*wr))>=wr)return 1
var i=ze(t)
var n=t-i
return yr[2*i]+yr[2*i+1]*n}function getDetailsVersionCurrent(){return Te}function getDetailsVersion0(){return 0}function makeNoise3DNormal(e){var t=m(e)
return function(e,r,a){return R(.5+.58*t(e,r,a),0,1)}}function Hexomes(){}function seedWorld(e){Z(e&&e.seed&&e.world_type)
rr=e.seed
ar=e.world_type
flushVerticalSlices()
hr=new Hexomes
Er={}
pr={}
n.rflow_cache=dr={}
mr=true
switch(ar){case"v1":tr=hexomeInitV1
ir=hexomeInitAfterBiomeTypeV1
n.getElevation=nr=vr
or=getElevationEstimateV1
sr=getBiomeTypeV1
n.getDetailsVersion=getDetailsVersionCurrent
break
default:console.error("Unknown world type: "+ar+", using flat")
case"flat":if(rr===S){tr=hexomeInitEmpty
mr=false}else tr=hexomeInitFlat
ir=f
n.getElevation=nr=getElevationFlat
or=getElevationFlat
sr=getBiomeTypeFlat
n.getDetailsVersion=getDetailsVersion0
w(rr)}var r="pc"+e.seed
for(var a=0;a<X.length;++a)X[a]=new T(""+r+a+"biome")
for(var t=0;t<o.length;++t)o[t]=new T(""+r+t+"world")
for(var i=0;i<s.length;++i)s[i]=makeNoise3DNormal(u(""+r+i+"world"))}function choiceDataSet(e,r){pr[e]=r}function hexomeInitEmpty(e){e.elevation=y.FLAT.fixed_elev
e.water_level=e.elevation}function hexomeInitFlat(e){e.elevation=y.FLAT.fixed_elev
e.water_level=-1}function hexomeInitV1(e){var r=H(e.hx,e.hy)
e.continent=U(r.cid)
var a=e.cont_idx=r.idx
e.cont_elevation=e.continent.getElevation(a)
e.slopes=e.continent.getSlopes(a)
e.humidity=e.continent.getHumidity(a)
e.cdist=e.continent.getCoastDistance(a)
e.water_level=e.continent.getWaterLevel(a)
e.classif=e.continent.getClassif(a)
e.river_bits=e.continent.getRiver(a)
e.rflow_dir=e.continent.getFlowDir(a)
e.rflow_amt=e.continent.getFlowAmount(a)
if(!e.river_bits&&7!==e.rflow_dir){e.rflow_dir=-1
e.rflow_amt=0}}function hexomeInitAfterBiomeTypeV1(e,r){e.elevation=e.cont_elevation
e.biome_param=r.random()
if(e.type===y.CLIFFS){var a=e.continent.getMinElev(e.cont_idx)
e.cliff_height=e.cont_elevation-a
e.elevation=a}}function getBiomeTypeFlat(e,r){return y.FLAT}var Nr=1
var Mr=.25
var br=.03
function weightedChoiceBuild(e){var r=0
for(var a=0;a<e.length;++a)r+=e[a][0]
return{total:r,list:e}}function weightedChoiceGet(e,r){var a=e.total,t=e.list
var i=a*r
for(var n=0;n<t.length;++n)if((i-=t[n][0])<=0)return t[n][1]
return t[0][1]}var Pr=weightedChoiceBuild([[Nr,"DENSE_FOREST_LEAVES"],[Mr,"PLAINS_FOREST"],[Mr,"PLAINS_FOREST_SPIKY"],[br,"FOREST_RUIN"],[br,"FOREST_MEGA_TREE"]])
var Cr=weightedChoiceBuild([[Nr,"PLAINS_FOREST"],[Mr,"PLAINS"],[Mr,"PLAINS_WITH_BERRIES"]])
var xr=weightedChoiceBuild([[Nr,"PLAINS"],[br,"PLAINS_BLUE_V3"],[br,"PLAINS_RED_V2"],[br,"PLAINS_YELLOW"],[br,"HILLS"],[br,"HILLS_LLAMOO"]])
var kr=weightedChoiceBuild([[Nr,"HILLS"],[br,"HILLS_LLAMOO"]])
var Fr=weightedChoiceBuild([[Nr,"MOUNTAINS"],[Mr,"SNOW_PINE_MOUNTAINS"],[br,"MOUNTAINS_FLOATY_ROCKS"]])
var Gr=weightedChoiceBuild([[Nr,"OCEAN"],[Nr,"CORAL_REEF_RIDGES"],[Nr,"CORAL_REEF_MASS"],[Mr,"CORAL_REEF_CAVES"]])
function getBiomeTypeV1(e,r){var a=e.cont_elevation,t=e.slopes,i=e.humidity,n=e.cdist,o=e.classif,s=e.river_bits
var v
if(o===ce)if(We(a-e.water_level)<20)v=y.SHALLOWS_SPIKY
else if(We(a-e.water_level)>50){var l=weightedChoiceGet(Gr,r)
v=y[l]}else v=y.OCEAN
else if(o===ue)v=y.RIVER_DELTA
else{var f=s&&d(s)
var u=t[3]
var c
if(u>.6&&n<.01)c="CLIFFS"
else if(o===K)if(u>.12||a<pe)c=weightedChoiceGet(Fr,r)
else c="TUNDRA"
else if(o===Y)if(i>.66)c="HILLS_FOREST"
else c=weightedChoiceGet(kr,r)
else if(o===j)if(i>.75)c=weightedChoiceGet(Pr,r)
else if(i>.5)c=weightedChoiceGet(Cr,r)
else if(i>.25)c=weightedChoiceGet(xr,r)
else c="DESERT_V2"
else Z(0)
if(f&&y[c+"_SPRING"])c+="_SPRING"
v=y[c]}Z(v)
if(!F()&&v.next_release){if(!v.fallback_biome)Z(false,"Generated unreleased biome without fallback: "+v.name)
var _=v.fallback_biome
if(!(v=y[_])||v.next_release)Z(false,"Invalid fallback_biome: "+_)}return v}function rangeOrValue(e,r){if("number"!==typeof r&&r.length)return e.floatBetween(r[0],r[1])
return r}var Ur=0
var Br=De.createGood(0)
function Hexome(e,r,a){var t=je(e/se)
var i=e-t*se
if(t!==a||i!==r)Z(false,"Unexpected Hexome("+e+", "+r+", "+a+") !== "+i+","+t)
this.uid=++Ur
this.phase=0
this.hid=e
this.hx=r
this.hy=a
this.dist=0
this.dist_noisy=0
this.details=[]
this.hydro_output_vsid=null
var n=a-.5*r
var o=r/he
this.unif_pos=p(o,n)
this.pos_world=p(o*_e,n*_e)
tr(this)
Br.reseed(u("b_"+rr+"_"+this.pos_world[0]+"_"+this.pos_world[1]))
var s=Br.random()
var v
var l=pr[this.hid]
if(l){v=l.seed
this.initFromChoiceData(l)}else{v=Br.uint32()
this.initFresh(s,v)}Br.reseed(v)
ir(this,Br)
this.blend_weight=Br.floatBetween(this.type.blend[0],this.type.blend[1])
this.params={}
for(var f in this.type)this.params[f]=this.type[f]
this.sort_uid=Br.range(65536)
this.params.debug_color=E(ie(),rangeOrValue(Br,this.type.debug_color_hsv[0]),rangeOrValue(Br,this.type.debug_color_hsv[1]),rangeOrValue(Br,this.type.debug_color_hsv[2]))}var Hr
function onHexomeChoice(e){Hr=e}Hexome.prototype.initFresh=function(e,r){this.seed=r
this.type=sr(this,e)
if(Hr)Hr(this)}
Hexome.prototype.initFromChoiceData=function(e){this.seed=e.seed
this.type=D[e.id]
Z(this.type,e.id)}
Hexome.prototype.toChoiceData=function(){return{seed:this.seed,id:this.type.id}}
var Wr=n.getHexomeIDExact=function(){var n=p()
var o=p()
return function getHexomeIDExactFn(e){$(n,e,1/_e)
o[0]=n[0]*he
o[1]=n[1]+.5*o[0]
var r=ze(o[0])
var a=o[0]-r
var t=ze(o[1])
var i=o[1]-t
if(i>1-a)if(i>2*a)++t
else if(i>.5*a){++r;++t}else++r
else if(i>.5*a+.5)++t
else if(i<=2*a-1)++r
return r+t*se}}()
var Vr=function(){var w=p()
var N=p()
var M=[[0,0],[1,1],[1,0]]
var b=[[0,0],[1,1],[0,1]]
var P=.005
return function getHexomesFn(e,r){Z(e!==x)
Z(isFinite(r[0]))
Z(isFinite(r[1]))
$(w,r,1/_e)
N[0]=w[0]*he
N[1]=w[1]+.5*N[0]
var a=ze(N[0])
var t=N[0]-a
var i=ze(N[1])
var n
if(t>N[1]-i)n=M
else n=b
var o=[]
var s=0
var v=0
for(var l=0;l<n.length;++l){var f=a+n[l][0]
var u=i+n[l][1]
var c=f+u*se
var _=hr[c]
if(!_)_=hr[c]=new Hexome(c,f,u)
var d=Ye(0,.75-k(_.unif_pos,w))
var h=_.blend_weight
var p=d*d*h
if((p=Math.pow(d,2+4*(1-h)))>0){s+=p
if(o.length)if(p>v){v=p
e[o.length]=e[0]
e[0]=p
o.push(o[0])
o[0]=_}else{e[o.length]=p
o.push(_)}else{v=p
e[o.length]=p
o.push(_)}}}if(!o.length){var E=["up="+w[0]+","+w[1]+",wps="+r[0]+","+r[1]]
for(var g=0;g<n.length;++g){var m=a+n[g][0]
var T=i+n[g][1]
var A=m+T*se
var S=hr[A]
var I=Ye(0,.75-k(S.unif_pos,w))
var R=S.blend_weight
var O=I*I*R
O=Math.pow(I,2+4*(1-R))
E.push("hid="+A+",hx="+m+",hy="+T+",up="+S.unif_pos[0]+","+S.unif_pos[1]+",d="+I+",bw="+R+",w="+O)}Z(o.length,E.join("\n"))}var D=P*s
for(var L=o.length-1;L>=0;--L)if(e[L]<D){C(o,L)
e[L]=e[o.length]}for(var y=0;y<o.length;++y){e[y]/=s
Z(o[y])}Z(o.length)
return o}}()
var qr=function(){var m=p()
var T=p()
var A=[[0,0],[1,1],[1,0]]
var S=[[0,0],[0,1],[1,1]]
var I=-Xe(.75)
return function getHexomesContFn(e,r){$(m,r,1/_e)
T[0]=m[0]*he
T[1]=m[1]+.5*T[0]
var a=ze(T[0])
var t=T[0]-a
var i=ze(T[1])
var n=T[1]-i
var o
if(t>n)o=A
else o=S
var s=[]
for(var v=0;v<o.length;++v){var l=a+o[v][0]
var f=i+o[v][1]
var u=l+f*se
var c=hr[u]
if(!c)c=hr[u]=new Hexome(u,l,f)
s.push(c)}var _=s[2]
var d=_.unif_pos[0]
var h=_.unif_pos[1]
var p
var E
if(t>n){p=(m[0]-d)/I
E=(-.5*(m[0]-d)+I*(m[1]-h))/I}else{p=(.5*(m[0]-d)+-I*(m[1]-h))/I
E=(.5*(m[0]-d)+I*(m[1]-h))/I}var g=1-p-E
e[0]=R(p,0,1)
e[1]=R(E,0,1)
e[2]=R(g,0,1)
return s}}()
function getHexome(e){var r=hr[e]
if(!r){var a=je(e/se)
var t=e-a*se
r=hr[e]=new Hexome(e,t,a)}return r}function getHexomeExact(e){return getHexome(Wr(e))}n.getHexomeIDsFromChunkPos=function(){var v=p()
var l=p()
var f=[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[1,2],[2,2]]
var u=[[-1,-1],[0,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]]
var c=ne/_e
return function getHexomeIDsFromChunkPosFn(e){$(v,e,c)
l[0]=v[0]*he
l[1]=v[1]+.5*l[0]
var r=ze(l[0])
var a=l[0]-r
var t=ze(l[1])
var i
if(a>l[1]-t)i=f
else i=u
var n=[]
for(var o=0;o<i.length;++o){var s=r+i[o][0]+(t+i[o][1])*se
n.push(s)}return n}}()
var zr=[[-2,1],[2,3],[-2,-3],[2,-1]]
function getContinentIDsForPos(e,r,a){Z(a)
var t=Wr(r)
var i=je(t/se)
var n=t-i*se
var o=qe(a/_e/2)
var s=0
for(var v=0;v<4;++v){var l=zr[v]
var f=B(n+l[0]*o,i+l[1]*o)
if(!s||-1===e.lastIndexOf(f,s-1))e[s++]=f}return s}function BlendWeightContext(){this.hexomes=null
this.hexomes_noisy=null
this.hexomes_cont=null
this.blend_weights=new Float32Array(3)
this.blend_weights_noisy=new Float32Array(3)
this.blend_weights_cont=new Float32Array(3)}var Yr=n.calcBlendWeights=function(){var n=p()
var o=p()
var s=p()
var v=p()
return function calcBlendWeightsFn(e,r,a,t,i){if(!t){s[0]=X[1].noise2D(r[0]*ur[0],r[1]*ur[0])*cr[0]
s[1]=X[2].noise2D(r[0]*ur[0],r[1]*ur[0])*cr[0]
c(n,r,s)
if(!i)e.hexomes=Vr(e.blend_weights,n)
e.hexomes_cont=qr(e.blend_weights_cont,n)}if(a){v[0]=X[3].noise2D(r[0]*ur[1],r[1]*ur[1])*cr[1]
v[1]=X[4].noise2D(r[0]*ur[1],r[1]*ur[1])*cr[1]
c(o,n,v)
e.hexomes_noisy=Vr(e.blend_weights_noisy,o)}}}()
function calcBlendWeightsVS(e,r,a){var t=e.blend_pos_world
c(t,e.pos_world,r)
if(e.single_hexome){Yr(e,t,false,false,true)
return}Yr(e,t,a)
e.blend_primary_hexome=e.hexomes[0]
if(a)e.blend_primary_hexome_noisy=e.hexomes_noisy[0]}function VerticalSlice(e){var r=je(e/se)
var a=e-r*se
this.pos_world=p(a*ne,r*ne)
this.vsid=e
this.single_hexome=false
this.phase=0
if(!gr){this.map=null
this.max_z=0}}function getVerticalSliceById(e){var r=_r[e]
if(!r)initPhase30(r=_r[e]=new VerticalSlice(e))
return r}function getVerticalSlice(e){return getVerticalSliceById(e[0]+e[1]*se)}var Kr=p()
function getVerticalSliceWorldPos(e){$(Kr,e,1/ne)
J(Kr,Kr)
return getVerticalSlice(Kr)}function getParam(e,r,a,t){var i=t?e.blend_weights_noisy:e.blend_weights
var n=t?e.hexomes_noisy:e.hexomes
var o=n.length
switch(L[a]){case M:return(t?e.blend_primary_hexome_noisy:e.blend_primary_hexome).params[a]
case N:for(var s=0;s<r.length;++s)r[s]=0
for(var v=0;v<o;++v){var l=i[v]
if(l){var f=n[v].params[a]
for(var u=0;u<r.length;++u)r[u]+=l*f[u]}}return r
default:Z(0)
return 0}}function getElevationFlat(e){e.last_base_elevation=y.FLAT.fixed_elev
return y.FLAT.fixed_elev}var jr=.333*_e
function cubicInterpElevation(e,r){var a=e.length
Z.equal(a,3)
var t=e[0]
var i=e[1]
var n=e[2]
var o=t.elevation
var s=i.elevation
var v=n.elevation
var l=r[0]
var f=r[1]
var u=r[2]
var c
var _
var d
var h
var p
var E
if(i.hx>t.hx){c=o+t.slopes[1]*jr
d=o+t.slopes[2]*jr
_=s-i.slopes[1]*jr
p=s-i.slopes[0]*jr
h=v-n.slopes[2]*jr
E=v+n.slopes[0]*jr}else{c=o+t.slopes[0]*jr
d=o+t.slopes[1]*jr
_=s-i.slopes[0]*jr
p=s+i.slopes[2]*jr
h=v-n.slopes[1]*jr
E=v-n.slopes[2]*jr}return s*f*f*f+3*_*l*f*f+3*p*f*f*u+3*c*l*l*f+(c+d+_+p+h+E)/6*6*l*f*u+3*E*f*u*u+o*l*l*l+3*d*l*l*u+3*h*l*u*u+v*u*u*u}var Xr=new Float32Array(3)
var Zr=0
var Qr=p()
var Jr=p()
function getElevationEstimateV1(e,r){if(!W(e,3*_e))return Zr
if(r){Jr[0]=X[1].noise2D(e[0]*ur[0],e[1]*ur[0])*cr[0]
Jr[1]=X[2].noise2D(e[0]*ur[0],e[1]*ur[0])*cr[0]
c(Qr,e,Jr)
e=Qr}var a=qr(Xr,e)
return Zr=cubicInterpElevation(a,Xr)}vr=function(){return function getElevationV1fn(e){var r=e.hexomes_cont
var a=e.blend_weights_cont
var t=cubicInterpElevation(r,a)
e.last_base_elevation=t
var i=e.blend_weights
var n=e.hexomes
var o=n.length
var s=0
var v={vs:e,pos_world:e.blend_pos_world}
for(var l=0;l<o;++l){var f=i[l]
if(f){var u=n[l]
var c=u.params.height_func
if(c){v.hexome=u
v.w0=r[0]===u?a[0]:r[1]===u?a[1]:a[2]
s+=f*c(v)}}}return t+s}}()
function getElevationEstimate(e,r){return or(e,r)}var $r=new Float32Array(3)
var ea=new Float32Array(3)
var ra=new Float32Array(3)
var aa=new Float32Array(2)
function initPhase30Base(e){e.blend_weights=$r
e.blend_weights_noisy=ea
e.blend_weights_cont=ra
e.blend_pos_world=aa}var ta=p((ne-1)/2,(ne-1)/2)
function initPhase30(e){Z.equal(e.phase,0);++Re[30]
var r=Date.now()
e.phase=30
initPhase30Base(e)
calcBlendWeightsVS(e,ta,false)
if(!gr){e.blend_weights_mid=e.blend_weights.slice(0)
e.hexomes_mid=e.hexomes.slice(0)
e.hexomes_cont_mid=e.hexomes_cont.slice(0)}e.owner_hexome=e.hexomes[0]
Z(e.owner_hexome)
e.mid_elevation=nr(e)
var a=e.last_base_elevation
var t=.5+.5*o[3].noise2D(e.pos_world[0]*fr,e.pos_world[1]*fr)
e.mid_elevation_eroded=l(t=.1+.8*t*t*t,e.mid_elevation,a)
e.mid_hexome_exact=getHexomeExact(e.blend_pos_world)
if(!gr){calcBlendWeightsVS(e,g,false)
e.origin_hexomes=e.hexomes.slice(0)
e.seed=e.vsid+e.owner_hexome.seed}Oe[30]+=Date.now()-r}var ia=function(){var p=ie()
return function getTintFn(e,r,a,t){var i=e.blend_weights_noisy
var n=e.hexomes_noisy
var o=n.length
for(var s=0;s<p.length;++s){var v=0
var l=0
var f=void 0
for(var u=0;u<o;++u){var c=i[u]
if(c){var _=n[u].params[t]
if(!_)_=n[u].params.tint_grass_hsv
var d=_[s]
if(Array.isArray(d)){Z(d.length>=4)
var h=d[3]+d[2]
if(d.length>=5)h+=1e4*d[4]
if(l!==h){l=h
f=.5+.5*X[d.length>=5?d[4]:s].noise2D(r[0]*d[2]+d[3],r[1]*d[2])}d=(d[1]-d[0])*f+d[0]}v+=c*d}}p[s]=v}E(a,p[0],p[1],p[2])}}()
n.getVSTintColors=function(){var n=new VerticalSlice
initPhase30Base(n)
return function getVSTintColorsFn(e,r,a){var t=Er[e]
if(!t){Yr(n,r,true)
Er[e]=t=[]
var i=t[Ue]=ie()
ia(n,r,i,"tint_grass_hsv")}return t[a]}}()
function getChunkTintColor(e,r){Z.equal(r,Be)
var a=q(e)
return ye[a]}n.getVSElevAndTile=function(){var l=new VerticalSlice
initPhase30Base(l)
var f=ie()
var u=ie()
var c=pe+.5*Ee
return function getVSElevAndTileFn(e,r){l.blend_pos_world=r
Yr(l,r,false)
l.blend_primary_hexome=l.hexomes[0]
var a=l.blend_primary_hexome.water_level
var t=nr(l)
var i
var n
var o
if(t<a){t=a
n=He
o=_}else if(o=dr[e])n=He
if(t>c)i=xe
else if(Ye(0,je(getParam(l,f,"surface_depth",false)[0]))>0)i=getParam(l,null,"surface",false)
else{getParam(l,f,"ground_depth",false)
var s=.5
if(Ye(0,je(f[0]+f[1]*s))>0)i=getParam(l,null,"ground",false)
else i=worldStoneType(r[0],r[1],t,0)}var v
if(i===Pe){Yr(l,r,true,true)
ia(l,r,u,"tint_lod_hsv")
v=u}return{elev:t,tile:i,tint:v,liquid:n,rflow_amt:o}}}()
function seedDetails(e){Z(e.phase>=30)
return e.seed}function uninitPhase50(e){if(e.phase<50)return
Z.equal(e.phase,50)
e.details.length=0
e.phase=37}n.initPhase50=function(){var q=p()
var z=p()
var Y=p()
var K=ie()
var j=De.createGood(0)
return function initPhase50fn(I){if(I.phase>=50)return
if(I.phase<37)$e(I);++Re[50]
var e=Date.now()
I.phase=50
$(q,I.pos_world,1/ne)
J(q,q)
var n={}
var o=[]
var s=[]
var v=[]
var R=Infinity
var l=-Infinity
var O=Infinity
function search(e,r){var a=getVerticalSliceById(e)
R=Ke(R,a.pos_world[0])
O=Ke(O,a.pos_world[1])
l=Ye(l,a.pos_world[0])
if(a.owner_hexome===I)s.push(a)
else{v.push(a)
if(!r)return}for(var t=0;t<Ie.length;++t){var i=e+Ie[t]
if(!n[i]){n[i]=true
o.push(i)}}}var r=q[0]+q[1]*se
var a=r
search(r,n[r]=true)
while(o.length)search(r=o.pop())
var D=l-R+16
Z(!I.details.length)
var L=[]
for(var t=0;t<v.length;++t){var i=v[t]
var f=i.pos_world[0]-R
var u=i.pos_world[1]-O
for(var c=0;c<ne-1;++c){L[u*D+f+c]=true
L[(u+c)*D+f+ne-1]=true
L[(u+ne-1)*D+f+c+1]=true
L[(u+c+1)*D+f]=true}}var y=0
function addDetail(e,r,a,t,i){var n=e.bounds,o=e.exclusion,s=e.priority
var v=j.uint32()
var l=++y
var f=r-R
var u=a-O
if(!t&&o)for(var c=0;c<o[1];++c)for(var _=0;_<o[0];++_)if(L[(u+c)*D+f+_])return
var d=ie(r,a)
if(o){for(var h=0;h<o[1];++h)for(var p=0;p<o[0];++p)L[(u+h)*D+f+p]=true
Q(z,d,o,.5)}else{z[0]=d[0]+(n[0][0]+n[1][0])/2
z[1]=d[1]+(n[0][1]+n[1][1])/2}J(z,z)
var E=getVerticalSliceWorldPos(z)
ee(Y,z,E.pos_world)
calcBlendWeightsVS(E,Y,false)
var g=nr(E)
d[2]=je(g)
var m
if(e.factory){if(!(m=e.factory(v,d,E,i)))return
Z(!m.seed||m.seed===v)
m.seed=v
Z(!m.uid)
m.uid=++l}else{var T=re(ie(),d,n[0])
var A=te(ie(),n[1],n[0])
m=fe({priority:s,uid:l<<16|I.sort_uid,origin:d,pos_world:T,size:A,detail_type:e,seed:v,hexome:I,provider_data:i})}ae(K,d,1/ve)
var S=K[0]+K[1]*se+K[2]*oe
m.owner_mcid=S
Z(m.bounds_buf)
Z(m.bounds_idx>=0)
Z(m.bounds_len<31)
I.details.push(m)}if(I.type.detail_provider){var _=getVerticalSliceById(a)
j.reseed(seedDetails(_))
var d=le[I.type.detail_provider](I)
for(var h=0;h<d.length;++h){var p=d[h]
var E=p.pos,g=p.type,m=p.provider_data
var T=E[0]
var A=E[1]
Z(T>=I.pos_world[0]-de&&T<=I.pos_world[0]+de)
Z(A>=I.pos_world[1]-de&&A<=I.pos_world[1]+de)
addDetail(g,T,A,true,m)}}var S=I.type.details
for(var w=0;w<S.length;++w){var N=S[w]
var M=N.type_name,b=N.freq,P=N.offs,C=N.chance
var x=le[M]
var k=N.min
var F=N.max
for(var G=0;G<s.length;++G){var U=s[G]
var B=k+Se(X[0],U.pos_world,b,P,F-k+1)
if(B<=0)continue
j.reseed(seedDetails(U))
for(var H=0;H<B;++H){var W=U.pos_world[0]+j.range(ne)
var V=U.pos_world[1]+j.range(ne)
if(j.random()>C)continue
addDetail(x,W,V,false)}}}Oe[50]+=Date.now()-e}}()
function initPhase60(e){if(e.phase>=60)return;++Re[60]
var r=Date.now()
Je(e)
e.phase=60
e.plants=[]
var a=false
for(var t=0;t<e.hexomes_mid.length;++t){var i=e.blend_weights_mid[t]
if(i){var n=e.hexomes_mid[t].type
if(n.plants&&n.plants.length)for(var o=0;o<n.plants.length;++o){var s=n.plants[o]
e.plants.push({weight:i,plant:s})
a=true}}}if(a)e.max_z++
Oe[60]+=Date.now()-r}function handleMC2DUnsub(e){var r=[]
var a=[]
var t={}
for(var i=0;i<e.length;++i){var n=e[i]
var o=je(n/se)
var s=n-o*se
var v=s*O+o*O*se
for(var l=0;l<O;++l)for(var f=0;f<O;++f){var u=_r[v+f+l*se]
if(u)r.push(u)}var c=ze(s*ve/de)-1
var _=ze(((s+1)*ve-1)/de)+1
for(var d=c;d<=_;++d){var h=o*ve+d*_e/2
var p=ze(h/_e)-1
var E=ze((h+ve-1)/_e)+1
for(var g=p;g<=E;++g){var m=d+g*se
if(!t[m]){t[m]=true
var T=getHexome(m)
if(T.phase>=37)a.push(T)}}}}if(!r.length&&!a.length)return
for(var A=0;A<a.length;++A){uninitPhase50(a[A])
er(a[A])}for(var S=0;S<r.length;++S){var I=r[S]
delete _r[I.vsid]}console.log(P(),"Unload "+r.length+" VSes, "+a.length+" Hexomes")}function startup(){Je=V.initPhase40
var e=a("./proc_gen_hydro.js")
$e=e.initPhase37
er=e.uninitPhase37
for(var r in y){if(y[r].height_func){Z(Lr[y[r].height_func])
y[r].height_func=Lr[y[r].height_func]}if(y[r].local_func){Z(Lr[y[r].local_func])
y[r].local_func=Lr[y[r].local_func]}}if(lr){var u=[30,40]
var c=[]
setInterval(function(){var e=[]
var r=[]
var a=[]
for(var t=0;t<u.length;++t){e.push(0)
r.push([Infinity,Infinity])
a.push([-Infinity,-Infinity])}for(var i in _r){var n=_r[i]
for(var o=0;o<u.length;++o)if(n.phase>=u[o]){e[o]++
var s=r[o]
var v=a[o]
s[0]=Ke(s[0],n.pos_world[0])
s[1]=Ke(s[1],n.pos_world[1])
v[0]=Ye(v[0],n.pos_world[0])
v[1]=Ye(v[1],n.pos_world[1])}}for(var l=0;l<u.length;++l)if(isFinite(r[l][0])){var f=r[l]+"-"+a[l]+" ("+e[l]+")"
if(f!==c[l]){c[l]=f
console.log(P(),"Phase"+u[l]+":",f)}}},3e4)}}},{"../common/globals":46,"../common/waygate_common":51,"../glov/client/hsv":54,"../glov/common/rand_alea":64,"../glov/common/rand_fast":65,"../glov/common/util":66,"../glov/common/vmath":68,"./biome_details":6,"./biome_types":7,"./context":9,"./continent":10,"./detail_gen_rendered":14,"./proc_gen":29,"./proc_gen_constants":31,"./proc_gen_details":32,"./proc_gen_hydro.js":33,"./proc_gen_shared":34,"./rand_seed":36,"./tiles":41,assert:void 0,"open-simplex-noise":void 0,"simplex-noise":void 0}],31:[function(e,r,a){"use strict"
a.STONE_FREQ_Z=a.STONE_FREQ_XY=a.SNOW_VARIATION=a.SNOW_ELEVATION=a.SKEW_X=a.PROP_4x4x1=a.PROP_4x1x4=a.PROP_2x2x2=a.PROP_2x2x1=a.PROP_2x1x4=a.PROP_1x4x4=a.PROP_1x2x4=a.PROP_1x1x4=a.PROP_1x1x2=a.PROP_1x1x1=a.HEX_WIDTH=a.HEX_HEIGHT=a.HEX_EDGE=a.C_WATER=a.C_RIVER_DELTA=a.C_PLAINS=a.C_MOUNTAINS=a.C_HILLS=void 0
var t=Math.sqrt
var i=a.HEX_EDGE=128
a.HEX_HEIGHT=t(3)*i
a.SKEW_X=1/t(.75)
a.HEX_WIDTH=1.5*i
a.C_WATER=0
a.C_PLAINS=1
a.C_HILLS=2
a.C_MOUNTAINS=3
a.C_RIVER_DELTA=4
a.SNOW_ELEVATION=900
a.SNOW_VARIATION=100
a.STONE_FREQ_XY=24e-6
a.STONE_FREQ_Z=6e-4
a.PROP_1x1x1=[1,1,1]
a.PROP_1x1x2=[1,1,2]
a.PROP_2x2x2=[2,2,2]
a.PROP_2x2x1=[2,2,1]
a.PROP_1x2x4=[1,2,4]
a.PROP_2x1x4=[2,1,4]
a.PROP_1x4x4=[1,4,4]
a.PROP_4x1x4=[4,1,4]
a.PROP_4x4x1=[4,4,1]
a.PROP_1x1x4=[1,1,4]},{}],32:[function(e,r,a){"use strict"
a.MAX_DETAIL_REACH=a.DETAILS_CURRENT_VERSION=void 0
a.detailGenGetDebugData=detailGenGetDebugData
a.detailGenGetHighest=detailGenGetHighest
a.detailGenLocal=detailGenLocal
a.detailGenMCIDs=detailGenMCIDs
a.detailGenMCIDs2=detailGenMCIDs2
a.detailGenSeed=detailGenSeed
a.detailGenSetData=detailGenSetData
a.detailStartup=detailStartup
a.f32Alloc=f32Alloc
a.i32Alloc=i32Alloc
var t=e("../common/globals")
var m=t.CHUNK_SIZE
var O=t.ID2
var D=t.ID_FACTOR
var L=t.MEGACHUNK_SIZE
var y=t.MEGACHUNK_VOXEL_SIZE
a.DETAILS_CURRENT_VERSION=1
var i=L/2
var A=a.MAX_DETAIL_REACH=(i-1)*m
var w=e("assert")
var n=e("../glov/common/rand_alea").randCreate
var _=e("../glov/common/verify")
var o=e("../glov/common/vmath")
var p=o.ivec3
var T=o.unit_vec
var h=o.v3add
var S=o.v3addScale
var N=o.v3iScale
var E=o.v3scale
var d=o.v3scaleFloor
var s=o.vec3
var g=e("../common/megachunk_common").parseChunkId
var v=e("./cave_generators")
var l=v.caveGenBoring
var f=v.caveGenMaze
var u=v.caveGenSphere
var c=v.oreVeinGen
var I=e("./proc_gen_biomes")
var R=e("./proc_gen_biomes")
var M=R.getHexome
var b=R.getVerticalSliceById
var P=e("./proc_gen_constants")
var C=P.HEX_HEIGHT
var x=P.HEX_WIDTH
var k=e("./proc_gen_shared")
var F=Math.floor,G=Math.round
var U=k.phase_counts,B=k.phase_timing
var H
var W=i
var V=4*m
var q=10
var z=-20
var Y=256
var K=.5
var j=16384
var X
var Z
var Q
var J=j
function sharedBufAlloc(){X=new ArrayBuffer(4*j)
Z=new Int32Array(X)
Q=new Float32Array(X)
J=0}function i32Alloc(e){w(e>=0&&e<=1024)
if(J+e>j)sharedBufAlloc()
var r=J
J+=e
return[Z,r]}function f32Alloc(e){w(e>=0&&e<=1024)
if(J+e>j)sharedBufAlloc()
var r=J
J+=e
return[Q,r]}function DetailMegaChunks(){}var $
function DetailMegaChunk(e,r){this.mcid=e
this.phase=0
w.equal(typeof r.ver,"number")
w.equal(typeof r.seed,"number")
this.ver=r.ver
this.seed=r.seed
this.midchunks=[]}DetailMegaChunk.prototype.dispose=function(){var e=this.details
if(e){for(var r=0;r<e.length;++r)e[r].dispose()
this.details=null}this.midchunks=null}
DetailMegaChunk.prototype.addDetail=function(e,r){var a=this
var t=e.bounds_buf,i=e.bounds_idx,n=e.bounds_len
var o={}
for(var s=0;s<n;++s){var v=i+6*s
var l=F(t[v]/V)
var f=F((t[v+1]-1)/V)
var u=F(t[v+2]/V)
var c=F((t[v+3]-1)/V)
var _=F(t[v+4]/V)
var d=F((t[v+5]-1)/V)
for(var h=_;h<=d;++h)for(var p=u;p<=c;++p)for(var E=l;E<=f;++E)o[(h*D+p)*D+E]=1
for(var g=0;g<3;++g){w(r[g]-t[v+2*g]<A)
w(t[v+2*g+1]-r[g]<=A)}}for(var m in o){var T=a.midchunks[m]
if(!T)T=a.midchunks[m]=[]
T.push(e)}a.details.push(e)}
var ee=6e4
var re
var ae
var te
function detailCleanupElem(e){if(e.last_use_time<te){e.cleanup()
e.last_use_time=0
return false}return true}function detailCleanup(){profilerStart("detailCleanup")
ae=null
te=Date.now()-ee
re=re.filter(detailCleanupElem)
detailCleanupSchedule()
profilerStop("detailCleanup")}function detailCleanupSchedule(){if(re.length&&!ae)ae=setTimeout(detailCleanup,ee/2)}function detailGenSeed(e){$=new DetailMegaChunks
re=[]}function detailGenSetData(e,r){if(r){var a=$[e]
w(!a||a.ver===r.ver&&a.seed===r.seed)
if(!a)$[e]=new DetailMegaChunk(e,r)}else{w($[e])
$[e].dispose()
delete $[e]}}function typeChoice(e,r){var a=e*r.total
var t=r.list,i=r.count
var n
for(var o=0;o<t.length;++o){var s=t[o]
if(s[2]&&i[o]===s[2])continue
n=o
if((a-=s[0])<=0){if(s[2]){i[o]++
if(i[o]===s[2])r.total-=s[0]}break}}return n}function listTotal(e){var r=0
for(var a=0;a<e.length;++a)r+=e[a][0]
return r}var ie=1
var ne=.25
var oe=.03
var se={}
function optsForVer(e){if(se[e])return se[e]
var r=[]
var a=[0,0]
if(e>0){r.push([ie,l,0,q])
r.push([ne,u,4,-20])
r.push([oe,f,1,-300])
a=[150,50]}var t=[]
var i=[0,0]
if(e>0){t.push([ie,c,0,z])
i=[750,50]}return se[e]={caves:r,caves_total:listTotal(r),caves_range:a,ores:t,ores_total:listTotal(t),ores_range:i}}var ve=n()
var le=p()
var fe=p()
function detailGenInitPhase1(E){if(E.phase>=1)return 0
E.phase=1
E.details=[];++U.d1
var e=Date.now()
var r=E.mcid
le[2]=G(r/O)
var g=(r-=le[2]*O)*L
le[1]=G(r/D)
r-=le[1]*D
le[0]=r
N(le,y)
var m=0
function spawnCaves(e,r,a,t,i){var n=[]
for(var o=0;o<r.length;++o)n.push(0)
var s={list:r,total:a,count:n}
for(var v=0;v<e;++v){var l=r[typeChoice(ve.random(),s)]
var f=l[1]
var u=l[3]
fe[0]=ve.range(y)
fe[1]=ve.range(y)
fe[2]=le[2]+ve.range(y)
var c=ve.uint32()
var _=g+(fe[0]>>4)+(fe[1]>>4)*D
var d=b(_)
if(fe[2]>=d.mid_elevation+u)continue
var h=ve.random()
if(fe[2]>=d.mid_elevation-t&&h<i)continue
fe[0]+=le[0]
fe[1]+=le[1]
var p=f(c,fe,d)
w(p.bounds_buf)
w(p.bounds_idx>=0)
w(p.bounds_len<31)
w(!p.seed||p.seed===c)
p.seed=c
w(!p.uid)
p.uid=++m
p.owner_mcid=E.mcid
E.addDetail(p,fe)}}var a=optsForVer(E.ver),t=a.caves,i=a.caves_total,n=a.caves_range,o=a.ores,s=a.ores_total,v=a.ores_range
ve.reseed(E.seed)
var l=ve.uint32()
spawnCaves(n[0]+ve.range(n[1]),t,i,Y,K)
ve.reseed(l)
spawnCaves(v[0]+ve.range(v[1]),o,s,-Infinity,0)
var f=F(le[0]/x)-1
var u=F((le[0]+y-1)/x)+1
r=E.mcid
for(var c=f;c<=u;++c){var _=le[1]+c*C/2
var d=F(_/C)-1
var h=F((_+y-1)/C)+1
for(var p=d;p<=h;++p){var T=M(c+p*D)
H(T)
for(var A=0;A<T.details.length;++A){var S=T.details[A]
var I=S.origin
if(S.owner_mcid===r)E.addDetail(S,I)}}}var R=Date.now()-e
B.d1+=R
B.d2-=R
return R}function cmpPriority(e,r){var a=e.priority-r.priority
if(a)return a
if(a=e.seed-r.seed)return a
return e.uid-r.uid}function boundsOverlap(e,r,a){var t=a.bounds_buf,i=a.bounds_idx,n=a.bounds_len
var o=0
for(var s=0;s<n;++s,i+=6)if(r[0]>t[i]&&e[0]<t[i+1]&&r[1]>t[i+2]&&e[1]<t[i+3]&&r[2]>t[i+4]&&e[2]<t[i+5])o|=1<<s
return o}function boundsOverlapMaxZ(e,r,a,t){var i=t.bounds_buf,n=t.bounds_idx,o=t.bounds_len
for(var s=0;s<o;++s,n+=6){var v=i[n+5]
if(v>e)if(a[0]>i[n]&&r[0]<i[n+1]&&a[1]>i[n+2]&&r[1]<i[n+3]&&a[2]>i[n+4]&&r[2]<v)e=v}return e}var ue=[0,1,D,D+1,O,O+1,O+D,O+D+1]
var ce=1/L
var _e=-W/L
function detailGenMCIDs(e){var r=F(e[0]*ce+_e)
var a=F(e[1]*ce+_e)
return[(F(e[2]*ce+_e)*D+a)*D+r,ue]}var de=1
function detailGenMCIDs2(e,r){var a=F(r[0]*ce)
var t=F(r[1]*ce)
var i=(F(r[2]*ce)*D+t)*D+a
var n=F(r[0]*ce-de)
var o=F(r[0]*ce+de)
var s=F(r[1]*ce-de)
var v=F(r[1]*ce+de)
var l=F(r[2]*ce-de)
var f=F(r[2]*ce+de)+1
var u=0
for(var c=l;c<=f;++c)for(var _=s;_<=v;++_)for(var d=n;d<=o;++d){i=(c*D+_)*D+d
e[u++]=i}return u}var he=s()
var pe=s()
var Ee=p()
function detailBlocked(e){var r=e.blocked_origin,a=e.blocked_size
S(pe,r,a,.5)
pe[2]=r[2]
E(he,pe,1/m)
h(Ee,r,a)
var t=detailGenMCIDs(he),i=t[0],n=t[1]
var o=F(pe[0]/V)+F(pe[1]/V)*D+F(pe[2]/V)*O
var s=a[2]
for(var v=0;v<n.length;++v){var l=i+n[v]
var f=$[l]
w(f)
if(!f)continue
detailGenInitPhase1(f)
var u=f.midchunks[o]
if(u)for(var c=0;c<u.length;++c){var _=u[c]
var d=boundsOverlap(r,Ee,_)
if(d)if(_.blocksOther(e,pe,s,d))return true}}return false}var ge=p()
function detailGenGetHighest(e){S(ge,e,T,m)
ge[2]=2147483647
d(he,e,1/m)
var r=detailGenMCIDs(he),a=r[0],t=r[1]
var i=F(e[0]/V)+F(e[1]/V)*D+F(e[2]/V-1)*O
var n=i+y/V*O
var o=-Infinity
for(var s=0;s<t.length;++s){var v=a+t[s]
var l=$[v]
if(!_(l))continue
detailGenInitPhase1(l)
for(var f=i;f<=n;f+=O){var u=l.midchunks[f]
if(!u)continue
for(var c=0;c<u.length;++c)o=boundsOverlapMaxZ(o,e,ge,u[c])}}return o-1}function detailGenLocal(e){var r=Date.now()
U.d2++
var a=e.vd
var t=a.pos_world
S(ge,t,T,m)
var i=detailGenMCIDs(a.pos),n=i[0],o=i[1]
var s=F(t[0]/V)+F(t[1]/V)*D+F(t[2]/V)*O
var v=[]
for(var l=0;l<o.length;++l){var f=n+o[l]
var u=$[f]
w(u)
if(!u)continue
detailGenInitPhase1(u)
var c=u.midchunks[s]
if(!c)continue
for(var _=0;_<c.length;++_){var d=c[_]
if(d.blockable&&!d.blocked_check){d.blocked=detailBlocked(d)
d.blocked_check=true}if(d.blocked)continue
var h=boundsOverlap(t,ge,d)
if(h){d.last_bits=h
v.push(d)}}}v.sort(cmpPriority)
var p=Date.now()
B.d2+=p-r
for(var E=0;E<v.length;++E){U.d3++
var g=v[E]
g.genLocal(e)
if(g.cleanup){if(!g.last_use_time)re.push(g)
g.last_use_time=p}}detailCleanupSchedule()
B.d3+=Date.now()-p}function detailGenGetDebugData(e,r){var a=detailGenGetDebugData.pos_world
if(!a)a=detailGenGetDebugData.pos_world=p()
var t=g(e)
E(a,t.chunk_pos,m)
S(ge,a,T,m)
var i=detailGenMCIDs(t.chunk_pos),n=i[0],o=i[1]
var s=F(a[0]/V)+F(a[1]/V)*D+F(a[2]/V)*O
var v=[]
for(var l=0;l<o.length;++l){var f=n+o[l]
var u=$[f]
if(!u)continue
detailGenInitPhase1(u)
var c=u.midchunks[s]
if(c)for(var _=0;_<c.length;++_){var d=c[_]
var h=boundsOverlap(a,ge,d)
if(h){d.last_bits=h
v.push(d)}}}v.sort(cmpPriority)
r(v=v.map(function(e){return e.toJSON?e.toJSON():e}))}function detailStartup(){H=I.initPhase50}},{"../common/globals":46,"../common/megachunk_common":49,"../glov/common/rand_alea":64,"../glov/common/verify":67,"../glov/common/vmath":68,"./cave_generators":8,"./proc_gen_biomes":30,"./proc_gen_constants":31,"./proc_gen_shared":34,assert:void 0}],33:[function(e,r,a){"use strict"
a.hydroChunkInitRange=void 0
a.initPhase37=initPhase37
a.seedWorld=seedWorld
a.setLODMode=setLODMode
a.uninitPhase37=uninitPhase37
var C=e("assert")
var t=e("../glov/common/util")
var x=t.clamp
var k=t.lerp
var i=e("../glov/common/vmath")
var F=i.v2add
var f=i.v2addScale
var u=i.v2scale
var n=i.vec2
var o=e("../common/globals")
var s=o.CHUNK_SIZE
var c=o.ID_FACTOR
var G=e("./priority_queue").priorityQueueCreate
var v=e("./proc_gen_biomes")
var l=e("./proc_gen_biomes")
var _=l.flushVerticalSlices
var U=l.getHexome
var B=l.getVerticalSliceById
var H=l.getVerticalSliceWorldPos
var d=e("./proc_gen_constants")
var h=d.C_RIVER_DELTA
var p=d.HEX_EDGE
var E=d.HEX_HEIGHT
var g=d.SKEW_X
var m=e("./proc_gen_shared")
var W=m.neighbor_id_offs
var V=m.phase_counts
var q=m.phase_timing
var T=e("./rand_seed").createGood
var z=Math.abs,A=Math.ceil,S=Math.floor,Y=Math.max,K=Math.min,I=Math.sqrt
var j=s/2
var X=40
var R=A(E/s)
var Z=(R+1)*(R+1)
var Q
var J
var $=false
function seedHydro(e){return e.seed+4321}var O=[1,1,2,3,4,6]
var D=[1,1,3,4,6,8]
function hydroInit(e,r,a,t){if(e.hydro_init)return
e.hydro_init=true
var i=T(seedHydro(e))
var n=K(t,5)
var o=O[n]
var s=D[n]
e.hydro_width=o+i.random()*s
e.hydro_jitter_x=i.range(9)-4
e.hydro_jitter_y=i.range(9)-4
e.hydro_elev=r}var ee=[c,c+1,1,-c,-c-1,-1]
var L=I(.75)
var y=[[n(-p/2,E/2),n(1,0)],[n(p/2,E/2),n(.5,-L)],[n(p,0),n(-.5,-L)],[n(p/2,-E/2),n(-1,0)],[n(-p/2,-E/2),n(-.5,L)],[n(-p,0),n(.5,L)]]
y.forEach(function(e){return u(e[1],e[1],s)})
var w=p/s-4
function addRiverMouths(e,r,a){if(e<1)return false
if(r.classif===h&&r.rflow_amt>1)return true
if(!r.river_bits)return false
for(var t=0;t<ee.length;++t){var i=r.hid+ee[t]
if(i===a)continue
var n=U(i)
if(0!==n.rflow_amt)if(addRiverMouths(e-1,n,r.hid))return true}return false}var N=n()
function initPhase35(e){if(e.phase>=35||!e.river_bits)return;++V[35]
var r=Date.now()
e.phase=35
var a=e.rflow_dir
if(7===a);else{C(a>=0&&a<6)
var t=y[a]
F(N,e.pos_world,t[0])
var i=t[1]
f(N,N,i,1.5)
var n=null
var o=Infinity
for(var s=0;s<w;++s){F(N,N,i)
var v=H(N)
var l=v.mid_elevation
if(l<o){o=l
n=v.vsid}}e.hydro_output_vsid=n}q[35]+=Date.now()-r}var re=[2,1,2,1,1,2,1,2]
var ae=50
var te=50
var ie=[[p/4,p/4],[-p/4,p/4],[p/4,-p/4],[-p/4,-p/4]]
var ne=n()
function rflowToErosion(e){return x((e-1)/2,0,1)}function getVSID(e){return e.vsid}var oe=false
function verticalSliceClear(){profilerStart("verticalSliceClear")
oe=false
_()
Q=v.vertical_slices
profilerStop("verticalSliceClear")}function initPhase37(T){if(T.phase>=37)return;++V[37]
var e=Date.now()
if($&&!oe){oe=true
setTimeout(verticalSliceClear,1e3)}initPhase35(T)
T.phase=37
if(addRiverMouths(6,T,null))T.river_mouth=true
var r=T.river_bits,a=T.hid,t=T.rflow_dir
if(7===t){C(!r)
for(var i=0;i<ee.length;++i){var n=a+ee[i]
if(U(n).river_bits&1<<(i+3)%6)r|=1<<i}C(r)}var o=[]
var s=[]
for(var v=0;v<ee.length;++v)if(v!==t&&r&1<<v){var l=a+ee[v]
var f=U(l)
initPhase35(f)
C(null!==f.hydro_output_vsid)
C(f.rflow_dir===(v+3)%6)
o.push(B(f.hydro_output_vsid))
s.push(f.rflow_amt)}if(!o.length&&null===T.hydro_output_vsid){q[37]+=Date.now()-e
return}T.hydro_inputs=o.map(getVSID)
var A=[]
var S={}
var I={}
var u=T.water_level
function connect(E,g,m){if(E.mid_elevation<g.mid_elevation){var e=E
E=g
g=e}var n=g.mid_elevation
function costEstimate(e){return z(e.pos_world[0]-g.pos_world[0])+z(e.pos_world[1]-g.pos_world[1])}function addPath(e){var r=rflowToErosion(m)
var a=Infinity
var t=rflowToErosion(T.rflow_amt)
var i=E.owner_hexome.type.min_erosion||0
var n=g.owner_hexome.type.min_erosion||0
var o=g.mid_elevation_eroded
for(var s=0;s<e.length;++s){var v=e[s]
var l=v[3]
var f=Q[l]
var u=s/(e.length-1)
var c=k(u,r,t)
var _=k(u,i,n)
var d=k(c,f.mid_elevation,f.mid_elevation_eroded)
if(d>f.mid_elevation-_)d=Y(f.mid_elevation-_,f.mid_elevation_eroded)
if(d>a)d=a
else{if(d<o)d=o
a=K(a,d)}v[2]=d
var h=S[l]
if(!h)S[l]=[d,c]
else{h[0]=K(d,h[0])
h[1]=Y(c,h[1])}var p=I[l]
if(p)if(p===m)I[l]=m+1
else I[l]=Y(m,p)
else I[l]=m}A.push(e)}var r=Z
var o=G()
var s={}
var v={}
var l={}
var f={}
function queue(e,r,a){var t=e.vsid
if(s[t])return
if(r&&e!==g&&e.mid_hexome_exact!==T)return
var i=a
if(r)i+=Y(0,e.mid_elevation-r.mid_elevation+1)*ae
if(e.mid_elevation<n)i+=(n-e.mid_elevation)*te
if(v[t]){if(i>=l[t])return
o.remove(e)}else v[t]=true
l[t]=i
e.score=i+costEstimate(e)
f[t]=r
o.add(e)}queue(E,null,0)
var a
while(a=o.pop()){C(--r)
if(a===g){var t=[]
while(a){t.push([a.pos_world[0]+j,a.pos_world[1]+j,1e3,a.vsid,0])
a=f[a.vsid]}t.reverse()
addPath(t)
break}var i=a.vsid
var u=l[i]
v[i]=false
s[i]=true
for(var c=0;c<W.length;++c){var _=i+W[c]
queue(B(_),a,u+re[c])}}}var c=H(T.pos_world)
var _=null!==T.hydro_output_vsid&&B(T.hydro_output_vsid)
var d=_
if(!d){var h=(d=c).mid_elevation
for(var p=0;p<ie.length;++p){F(ne,T.pos_world,ie[p])
var E=H(ne)
if(E.mid_elevation<h)h=(d=E).mid_elevation}h=K(u,h)
for(var g=0;g<o.length;++g)h=K(h,o[g].mid_elevation)}for(var m=0;m<o.length;++m)connect(o[m],d,s[m])
if(_&&!o.length){T.hydro_source_vsid=c.vsid
connect(c,_,T.rflow_amt)}if($)for(var R in I)J[R]=I[R]
else{for(var O=0;O<A.length;++O){var D=A[O]
var L=D[0][2]
for(var y=0;y<D.length;++y){var w=D[y]
var N=w[3]
var M=S[N]
w[2]=L=K(M[0],L)
var b=Q[N]
var P=I[N]+(L<=u?1:0)
hydroInit(b,L,M[1],P)
w[0]+=b.hydro_jitter_x
w[1]+=b.hydro_jitter_y
if(T.river_mouth){w[4]=b.hydro_width+x(X-2*(L-u),0,X)
w[2]-=x(X-(L-u),0,X)}else w[4]=b.hydro_width}}if(A.length)T.hydro_paths=A}q[37]+=Date.now()-e}function uninitPhase37(e){if(e.phase<37)return
C.equal(e.phase,37)
e.hydro_paths=null
e.phase=35}a.hydroChunkInitRange=function(){var l=n()
return function(e,r){u(l,e,1/E)
var a=S(l[0]*g)
var t=a+(A(r/E*g)+1)
var i=A(r/E)+1
for(var n=a;n<=t;++n){var o=S(l[1]+.5*n)
var s=o+i
for(var v=o;v<=s;++v)initPhase37(U(v*c+n))}}}()
function setLODMode(){$=true
v.setLODMode()}function seedWorld(e){Q=v.vertical_slices
J=v.rflow_cache}},{"../common/globals":46,"../glov/common/util":66,"../glov/common/vmath":68,"./priority_queue":28,"./proc_gen_biomes":30,"./proc_gen_constants":31,"./proc_gen_shared":34,"./rand_seed":36,assert:void 0}],34:[function(e,r,a){"use strict"
a.intNoise=intNoise
a.phase_timing=a.phase_counts=a.neighbor_id_offs=void 0
var t=e("../common/globals").ID_FACTOR
var o=Math.floor
var i=[30,35,37,40,50,60,70,"d1","d2","d3",90,100,"zm"]
a.neighbor_id_offs=[-t-1,-t,1-t,-1,1,t-1,t,t+1]
var n=a.phase_timing={}
var s=a.phase_counts={}
i.forEach(function(e){n[e]=0
s[e]=0})
function intNoise(e,r,a,t,i){var n=o((.5+.5*e.noise2D(r[0]*a+t,r[1]*a))*i)
if(n===i)n=i-1
return n}},{"../common/globals":46}],35:[function(e,r,a){"use strict"
a.startup=startup
var t=e("assert")
var i=e("../glov/client/worker_thread").addHandler
var n=e("../common/voxel_data_common").ZMAP_UNDERGROUND
var o=e("./context").setAccessPrerelease
var c=e("./continent").continentHandleData
var s=e("./continent_gen").continentGen
var v=e("./continent_serialize").continentSerialize
var _=e("./proc_gen")
var l=e("./proc_gen")
var d=l.handleHexomeChoices
var f=l.setFlatOreType
var u=e("./proc_gen_biomes")
var h=e("./proc_gen_biomes").handleMC2DUnsub
var p=e("./proc_gen_details")
var E=p.detailGenGetDebugData
var g=p.detailGenSetData
var m=e("./proc_gen_shared")
var T=m.phase_counts
var A=m.phase_timing
var S=e("./task_sched_worker")
var I=false
var R=[]
var O=[]
function onZMap(e,r){t(I)
if(r===n)R.push({vsid:e,data:n,from:"procgen"})
else{R.push({vsid:e,data:r.data,from:"procgen"})
O.push(r.data.buffer)}}var D=[]
function onHexomeChoice(e){if(I)D.push({hid:e.hid,data:e.toChoiceData()})}function gen(e,r){var a=Date.now()
I=true
var t=e.hexome_choices,i=e.continents,n=e.details,o=e.mc2d_unsubs
if(t)d(t)
if(i)c(i)
if(n)for(var s=0;s<n.length;s+=2)g(n[s],n[s+1])
if(o)h(o)
var v=_.gen(e)
var l=[]
if(v.data)l.push(v.data.buffer)
if(v.liquid)l.push(v.liquid.buffer)
var f
if(R.length){f=R
l=l.concat(O)
R=[]
O=[]}var u
if(D.length){u=D
D=[]}r({data:v.data,liquid:v.liquid,full:v.full,liquid_stable:v.liquid_stable,props:v.props,gen_time:Date.now()-a,zmaps:f,hexome_choices:u},l)}function genContinent(e,r){var a=e.seed
var t=v(s(a))
r(t,[t.buffer])}function startup(){_.startup()
_.onZMap(onZMap)
u.onHexomeChoice(onHexomeChoice)
i("seed",function(e){t(!D.length)
t(!R.length)
_.seedWorld(e)})
i("access_prerelease",function(e){o(e)})
S.addHandler("gen",gen)
S.registerTrackingData("phase_counts",T)
S.registerTrackingData("phase_timing",A)
S.addHandler("gen_continent",genContinent)
S.addHandler("detail_debug",E)
S.addHandler("flat_ore_type",f)}},{"../common/voxel_data_common":50,"../glov/client/worker_thread":59,"./context":9,"./continent":10,"./continent_gen":11,"./continent_serialize":12,"./proc_gen":29,"./proc_gen_biomes":30,"./proc_gen_details":32,"./proc_gen_shared":34,"./task_sched_worker":40,assert:void 0}],36:[function(e,r,a){"use strict"
var t=e("../glov/common/rand_alea.js").randCreate
var i=e("../glov/common/rand_fast.js").randFastCreate
a.createFast=i
a.createGood=t},{"../glov/common/rand_alea.js":64,"../glov/common/rand_fast.js":65}],37:[function(e,r,a){"use strict"
a.SAPLING_TYPE_WILLOW=a.SAPLING_TYPE_POPLAR=a.SAPLING_TYPE_PINE=a.SAPLING_TYPE_OAK=a.SAPLING_TO_MODEL=a.SAPLING_TO_MAT=a.SAPLING_GROWTH_STEPS=void 0
a.saplingGetVD=saplingGetVD
a.saplingHandleGen=saplingHandleGen
a.saplingPrune=saplingPrune
a.saplingPruneForProcgen=saplingPruneForProcgen
a.saplingPruneIncremental=saplingPruneIncremental
var t=e("./tiles_const").TILES
var i=e("../common/materials_common").Mat
a.SAPLING_GROWTH_STEPS=10
var s=a.SAPLING_TYPE_WILLOW=0
var v=a.SAPLING_TYPE_PINE=1
var l=a.SAPLING_TYPE_OAK=2
var f=a.SAPLING_TYPE_POPLAR=3
a.SAPLING_TO_MODEL=["willow","pine","oak","poplar"]
a.SAPLING_TO_MAT=[i.LIGHT_WOOD,i.RED_WOOD,i.DARK_WOOD,i.WOOD]
var u=e("assert")
var n=e("../glov/common/vmath")
var D=n.ivec3
var o=n.v3sub
var c=e("./biome_details")
var _=e("./biome_details")
var d=_.TREE_DIM_HALF
var h=_.TREE_HEIGHT_OFFSET
var p=t.LEAVES1,E=t.LEAVES5
var L=Math.max,y=Math.min
function shrink(e){var r=e.data,a=e.size
var t=a[0],i=a[1],n=a[2]
var o=[Infinity,Infinity,Infinity]
var s=[0,0,0]
var v=[0,0,0]
var l=0
for(v[2]=0;v[2]<n;++v[2])for(v[1]=0;v[1]<i;++v[1])for(v[0]=0;v[0]<t;++v[0],++l)if(r[l])for(var f=0;f<3;++f){o[f]=y(o[f],v[f])
s[f]=L(s[f],v[f])}if(!isFinite(o[0]))o[0]=o[1]=o[2]=0
s[0]+=1
s[1]+=1
s[2]+=1;--o[0];--o[1];--o[2]
var u=s[0]-o[0]+1
var c=s[1]-o[1]+1
var _=s[2]-o[2]+1
var d=0
var h=r
var p=u*c*_
if(o[0]<0||o[1]<0||o[2]<0||u>t||c>i||u*c*_>r.length)h=new Uint8Array(p)
for(var E=0;E<_;++E){var g=o[2]+E
if(g<0||g>=n){for(var m=0;m<u*c;++m)h[d++]=0
continue}for(var T=0;T<c;++T){var A=o[1]+T
if(A<0||A>=i){for(var S=0;S<u;++S)h[d++]=0
continue}for(var I=0;I<u;++I){var R=o[0]+I
if(R>=0&&R<t)h[d++]=r[(g*a[1]+A)*a[0]+R]
else h[d++]=0}}}e.size=D(u,c,_)
e.stride1=e.size[0]
e.stride2=e.size[0]*e.size[1]
e.data=h.slice(0,d)
var O=e
O.offset=D(o[0],o[1],o[2])
return O}function saplingGetVD(e,r,a,t){var i
if(a===s)i=c.genWillowV2(null,null,e,r)
else if(a===v)i=c.genPineV2(null,null,e,r,false)
else if(a===l)i=c.genOakV2(null,null,e,r)
else if(a===f)i=c.genPoplarV2(null,null,e,r)
else u(false)
var n=d+d*i.stride1+h*i.stride2
i.data[n]=0
var o=shrink(i)
u(o.size instanceof Int32Array)
u(o.offset instanceof Int32Array)
return o}var g=[]
var m
var T=[]
var A
var S
var I
var R
function floodFillPruneIncStart(e,r,a){R=a
if(!I||I.length<a.data.length)I=new Uint8Array(a.data.length)
else I.fill(0)
A=m=0
S=true
var t=a.stride1,i=a.stride2
var n=r[2]*i+r[1]*t+r[0]
g[m++]=n}function floodFillPruneFinish(e,r){profilerStart("floodFillPruneFinish")
var a=[]
var t=[]
var i=r.data
var n=i.length
var o=0
var s=0
for(var v=0;v<n;v++)if(!e[v]){var l=i[v]
if(l)if(l>=p&&i[v]<=E)t[s++]=v
else a[o++]=v}var f=s
for(var u=0;u<o;++u)t[f++]=a[u]
profilerStop()
return{to_prune:t,total:f,leaves_count:s,wood_idx:s,wood_count:o,visited:e}}function floodFillPruneIncFinish(e){profilerStart("floodFillPruneIncFinish")
var r=[]
var a=[]
var t=e.data
var i=t.length
var n=0
var o=0
for(var s=0;s<i;s++)if(!I[s]){var v=t[s]
if(v)if(v>=p&&t[s]<=E)a[o++]=s
else r[n++]=s}var l=o
for(var f=0;f<n;++f)a[l++]=r[f]
profilerStop()
return{to_prune:a,total:l,leaves_count:o,wood_idx:o,wood_count:n,visited:I}}function filli(e,r){if(!I[r]){var a=e.data[r]
if(a){var t=a>=p&&a<=E
if(S){I[r]=1
if(t)T[A++]=r
else g[m++]=r}else if(t){I[r]=1
T[A++]=r}}}}function floodFillPruneIncWork(e,r,a){u(R===r)
var t=r.stride1,i=r.stride2
if(m||A){profilerStart("flood fill")
while((S?m:A)&&a>0){var n=S?g[--m]:T[--A]
a-=8
filli(r,n+1)
filli(r,n-1)
filli(r,n+t)
filli(r,n-t)
filli(r,n+i)
filli(r,n-i)
filli(r,n+1+t)
filli(r,n+1-t)
filli(r,n+1+i)
filli(r,n+1-i)
filli(r,n-1+t)
filli(r,n-1-t)
filli(r,n-1+i)
filli(r,n-1-i)
filli(r,n+t+i)
filli(r,n+t-i)
filli(r,n-t+i)
filli(r,n-t-i)
if(S&&!m)S=false}profilerStop()
if(m||A)return false}return floodFillPruneIncFinish(r)}var O=null
function floodFillPrune(e,r,t){profilerStart("top")
var i=[]
var n=[]
if(!O||O.length<r.data.length)O=new Uint8Array(r.data.length)
else O.fill(0)
var o=O
var s=r.data,a=r.stride1,v=r.stride2
var l=true
function fill(e){if(!o[e]){var r=s[e]
if(r){var a=r>=p&&r<=E
if(l)if(a){if(!t){o[e]=1
n.push(e)}}else{o[e]=1
i.push(e)}else if(a){o[e]=1
i.push(e)}}}}var f=e[2]*v+e[1]*a+e[0]
i.push(f)
while(i.length){var u=i.pop()
fill(u+1)
fill(u-1)
fill(u+a)
fill(u-a)
fill(u+v)
fill(u-v)
fill(u+1+a)
fill(u+1-a)
fill(u+1+v)
fill(u+1-v)
fill(u-1+a)
fill(u-1-a)
fill(u-1+v)
fill(u-1-v)
fill(u+a+v)
fill(u+a-v)
fill(u-a+v)
fill(u-a-v)
if(!i.length&&l){l=false
i=n}}profilerStop()
return floodFillPruneFinish(o,r)}var w=D()
var N=D(d,d,h)
function saplingPrune(e,r){profilerStart("saplingPrune")
o(w,N,e.offset)
var a=floodFillPrune(w,e,r)
profilerStop("saplingPrune")
return a}function saplingPruneIncremental(e,r,a){profilerStart("saplingPruneIncremental")
if(!r.prune_started){o(w,N,e.offset)
r.prune_started=true
floodFillPruneIncStart(r,w,e)}var t=floodFillPruneIncWork(r,e,a)
profilerStop("saplingPruneIncremental")
return t}var M=D()
function saplingPruneForProcgen(e){var r=e
u(!r.offset)
r.offset=M
var a=saplingPrune(r,false)
var t=a.to_prune,i=a.total
for(var n=0;n<i;++n)r.data[t[n]]=0}function saplingHandleGen(e,r){var a=saplingGetVD(e.age,e.seed,e.type,e.position)
r({size:a.size,data:a.data,offset:a.offset},[a.data.buffer])}},{"../common/materials_common":48,"../glov/common/vmath":68,"./biome_details":6,"./tiles_const":42,assert:void 0}],38:[function(e,r,a){"use strict"
a.startup=startup
var t=e("./saplings_shared.js").saplingHandleGen
var i=e("./task_sched_worker.js").addHandler
function startup(){i("gen_sapling",t)}},{"./saplings_shared.js":37,"./task_sched_worker.js":40}],39:[function(e,r,a){"use strict"
a.STONE_TIER_SCALAR=a.STONE_TIER_NAMES=a.STONE_TIER_DISTRO=a.STONE_TIER_DEPTH=a.ORE_FREQ=a.ORE_DROPRATE=a.ORE_DISTRO=void 0
var t=e("assert")
var i=e("../common/materials_common").Mat
var o={0:{depth_delta:50,scalar:1},1:{depth_delta:40,scalar:1.5},2:{depth_delta:70,scalar:2},3:{depth_delta:70,scalar:2.5},4:{depth_delta:40,scalar:3},5:{depth_delta:70,scalar:3.5},6:{depth_delta:70,scalar:4},7:{depth_delta:70,scalar:4.5},8:{depth_delta:70,scalar:5},9:{depth_delta:Infinity,scalar:1}}
var s=a.STONE_TIER_DEPTH=[]
var v=a.STONE_TIER_SCALAR=[]
a.STONE_TIER_NAMES=[];(function(){var e=0
for(var r in o){var a=Number(r)
var t=o[a],i=t.depth_delta,n=t.scalar
e+=i
s[a]=e
v[a]=n}})()
a.ORE_FREQ=1/6
var n=a.ORE_DISTRO=[null,i.COPPER,i.TIN,i.IRON,i.SILVER,i.EMBERYLLIUM,i.GOLD,i.COBALT,i.MYTHRIL,i.AETHERSTONE]
var l=a.ORE_DROPRATE=[0,1,1,1,1,1,1,1,1,1]
t.equal(n.length,l.length)
a.STONE_TIER_DISTRO=[[-Infinity,[1,3,1,1,1,3,1,1,3]],[s[0],[2,2,2,2,2,2,2,2,2]],[s[1],[1,3,2,3,2,3,1,3,3]],[s[2],[1,5,2,5,4,5,5,4,5]],[s[3],[1,6,3,6,6,5,6,4,6]],[s[4],[7,7,3,6,7,5,7,4,7]],[s[5],[8,2,8,6,7,8,8,4,8]],[s[6],[1,9,3,9,9,8,9,9,8]],[s[7],[1,2,3,6,7,5,9,4,8]],[Infinity,null]]},{"../common/materials_common":48,assert:void 0}],40:[function(e,r,E){"use strict"
E.addHandler=addHandler
E.addPreHandler=addPreHandler
E.batch_id=void 0
E.registerTrackingData=registerTrackingData
E.startup=startup
var g=e("assert")
var a=e("../glov/client/worker_thread")
var m=e("../glov/client/worker_thread").sendmsg
var i=e("../glov/common/verify")
var t=e("./context")
var n=t.contextSetDebug
var o=t.contextSetThreadName
var T=Math.ceil
var A={}
var S={}
function addHandler(e,r){g(!A[e])
A[e]=r}function addPreHandler(e,r){g(!S[e])
S[e]=r}var I={}
function registerTrackingData(e,r){I[e]=r}function onTaskBatch(e){E.batch_id=e.batch_id
var r=e.batch
for(var a=0;a<r.length;++a){var t=r[a]
var i=t.type,n=t.data
var o=S[i]
if(o)o(n)}var s=[]
var v=[]
var l
var f
var u=T(r.length/3)+1
function flush(){m("task_batch_done",{results:s,tracking_data:I},v)
s=[]
v=[]}function handleResult(e,r){f=true
s.push({task_id:l,res:e})
if(r)for(var a=0;a<r.length;++a)v.push(r[a])
if(s.length>=u)flush()}for(var c=0;c<r.length;++c){var _=r[c]
l=_.task_id
var d=_.type,h=_.data
var p=A[d]
g(p)
f=false
p(h,handleResult)
g(f)}if(s.length)flush()}function onWorkerInit(e){var r=e.should_throw,a=e.name,t=e.is_debug
o(a)
n(t)
i.dothrow(r)}function startup(){a.addHandler("task_batch",onTaskBatch)
a.addHandler("worker_init",onWorkerInit)
o("worker")}},{"../glov/client/worker_thread":59,"../glov/common/verify":67,"./context":9,assert:void 0}],41:[function(e,r,a){"use strict"
a.priority_solid=a.priority_liquid=a.liquid_name=a.liquid_colors=a.liquid_code_name=a.VNUDGE_BIT=a.TILE_PROP_PENDING=a.TILE_HIT_LIQUID=a.STONES_BY_TIER=a.STONES=a.NUM_STONES=a.MAT_METAL_TINT=a.DIG_RATE_PROP=a.DIG_RATE_DEFAULT=void 0
a.setMetalTints=setMetalTints
a.setUnreleasedTiles=setUnreleasedTiles
a.tileMapIdentityTinted=tileMapIdentityTinted
a.tile_name_block=a.tile_name=a.tile_map_liquids=a.tile_map_identity=a.tile_map_default=a.tile_info=a.tile_colors=a.tile_code_name=void 0
var t
var y=e("assert")
var i=e("../glov/common/util")
var n=i.defaults
var o=i.merge
var s=e("../glov/common/vmath")
var v=s.v3copy
var l=s.vec4
var w=e("../common/ids").TYPE_BLOCK
var f=e("../common/materials_common").Mat
var u=e("./atlas_params.json")
var c=e("./autogen/liquid_tiles_data")
var _=e("./autogen/tiles_data")
var d=e("./context").getAccessPrerelease
var h=e("./tiles_const").Tint
var p=e("./tiles_const")
var N=o(a,p.TILES)
a.tile_name=[]
a.tile_name_block=[]
a.tile_info=[]
var E=a.tile_code_name={}
var g=Object.keys(N)
for(var m=0;m<g.length;++m)E[N[g[m]]]=g[m]
var T=o({},p.LIQUID_TILES)
o(N,T)
a.liquid_name=[]
var A=a.liquid_code_name=[]
var S=Object.keys(T)
for(var I=0;I<S.length;++I)A[T[S[I]]]=S[I]
o(N,{TINT_GRASS:h.GRASS,TINT_ORE:h.ORE,TINT_MAX:h.MAX});(function(){var e=Object.keys(N)
for(var r=0;r<e.length;++r)N["TILE_"+e[r]]=N[e[r]]})()
a.TILE_HIT_LIQUID=256
a.TILE_PROP_PENDING=257
var R=function(){var e=[]
for(var r=0;r<14;++r)e.push(l(1,0,1,1))
return e}()
var M=a.MAT_METAL_TINT={}
M[f.COPPER]=R[0]
M[f.IRON]=R[1]
M[f.TIN]=R[2]
M[f.BRONZE]=R[3]
M[f.SILVER]=R[4]
M[f.EMBERYLLIUM]=R[5]
M[f.GOLD]=R[6]
M[f.BRIGHTSTEEL]=R[7]
M[f.COBALT]=R[8]
M[f.MYTHRIL]=R[9]
M[f.AETHERSTONE]=R[10]
M[f.AETHERSTEEL]=R[11]
M[f.MUTTAL]=R[12]
var O=a.tile_colors=[]
var D=a.liquid_colors=[]
function rgb(e,r,a){return new Uint8Array([e,r,a])}O[N.STONE]=rgb(152,157,178)
O[N.STONE_LIGHT]=rgb(196,205,234)
O[N.STONE_DARK]=rgb(111,115,137)
O[N.STONE_RED]=rgb(155,116,101)
O[N.DIRT]=rgb(180,99,69)
O[N.SNOW]=rgb(201,240,253)
O[N.SAND]=rgb(250,255,177)
O[N.COAL]=rgb(33,32,34)
O[N.CORAL1]=rgb(198,0,117)
O[N.CORAL2]=rgb(26,59,204)
O[N.VEINIUM]=rgb(222,155,255)
O[N.GLASS]=rgb(199,225,242)
O[N.TILLED]=O[N.DIRT]
O[N.TILLED_WATERED]=O[N.DIRT]
O[N.BRICK_CLAY]=rgb(222,110,46)
O.def=rgb(255,0,255)
D[N.WATER]=rgb(0,98,228)
var L=a.tile_map_default=o({},_)
y(!_.undefined,'Tiles .yaml found with unknown TILE ID "'+(null==(t=_.undefined)?void 0:t.tile_code)+'"')
L[N.COAL].tint_color=R[13]
y(L.prop)
for(var b=N.PROP_BASE;b<=N.PROP_MAX;++b)L[b]=n({debug:"PROP_"+(b-N.PROP_BASE),tile_code:"PROP_"+(b-N.PROP_BASE)},L.prop)
delete L.prop
y(L.unknown)
L.unknown.tile_code="EMPTY"
for(var P=0;P<256;++P)if(!L[P])L[P]=L.unknown
var C=a.tile_map_liquids=o({},c)
a.DIG_RATE_DEFAULT=1
a.DIG_RATE_PROP=.5
var x=a.STONES=[N.STONE,N.STONE,N.STONE,N.STONE_DARK,N.STONE,N.STONE_LIGHT,N.STONE,N.STONE_LIGHT,N.STONE_LIGHT,N.STONE,N.STONE,N.STONE_DARK,N.STONE,N.STONE_LIGHT,N.STONE,N.STONE_LIGHT,N.STONE,N.STONE,N.STONE_RED,N.STONE,N.STONE]
a.NUM_STONES=x.length
var k=[N.STONE,N.STONE_LIGHT,N.STONE_DARK,N.STONE_RED]
a.STONES_BY_TIER=[0,1,2,3].map(function(a){return x.map(function(e){var r=k.indexOf(e)
return k[(r+a)%k.length]})})
var F=a.VNUDGE_BIT=128
function fillMaps(h,e,r){var p={}
var E={}
var g={}
var m={}
var T={}
var A={}
var S={}
var I={}
var R={}
var O=256
var D=[]
var L=[]
var a=function _loop(e){var a=h[e]
var r=Number(e)
if(!a.inv&&a.limited_blueprint)a.inv=[a.limited_blueprint]
if(!a.inv){y(isFinite(r))
a.inv=[r]}if(!Array.isArray(a.inv))a.inv=[a.inv]
for(var t=0;t<a.inv.length;++t){var i=a.inv[t]
if("number"===typeof i)a.inv[t]={type:w,id:i}
else y(i.id)}if(a.mat&&M[a.mat])a.tint_color=M[a.mat]
if(a.crafted)a.stamina_use=0
if(a.unlimited_only)y(a.limited_blueprint)
var n=!a.unlimited_only&&!a.unplaceable
if(n&&(1!==a.inv.length||a.inv[0].type!==w||a.inv[0].id!==r))n=false
a.allowed_in_inventory=n
a.tangible=a.tangible||r<N.INTANGIBLE
if(a.force_mesh)S[r]=true
if(a.mat&&!a.not_material_source){y(isFinite(r))
if(a.crafted){y(!L[a.mat])
L[a.mat]=r}else if(!a.unplaceable){y(!D[a.mat])
D[a.mat]=r}}var o=a.alpha||false
var s=a.alpha_cutout||false
var v=(a.tile1?0:a.tile4?3:2)<<5
var l=a.tint||0
var f=a.tint_color||void 0
var u=a.unlit||false
var c=a.doublesided||false
if(f){if(void 0!==I[a.def]&&I[a.def]!==f){var _=--O
R[_]=a.def
a.def=_}I[a.def]=f}function assignValues(e){p[e]=o
E[e]=o||s
A[e]=c
g[e]=v
if(l){y(void 0===m[e]||m[e]===l)
m[e]=l}T[e]=u}assignValues(a.def)
if(a.face){y(!f)
for(var d=0;d<a.face.length;++d)if(a.face[d])assignValues(a.face[d])}["above","below"].forEach(function(e){if(a[e]){y(!f)
for(var r in a[e])assignValues(a[e][r])}})}
for(var t in h)a(t)
if(e)for(var i=e;i<=r;++i)if(g[i])g[i]|=F
h.tile_rate=g
h.alpha_map=p
h.alpha_allow_map=E
h.doublesided_map=A
h.force_mesh_map=S
h.tint_map=m
h.tint_colors=I
h.unlit_map=T
h.material_map=D
h.material_crafted_map=L
h.tile_override=R}fillMaps(L,u.primary.nudge[0],u.primary.nudge[1])
fillMaps(C)
Object.keys(C.alpha_allow_map).forEach(function(e){return L.alpha_allow_map[e]=true})
L.material_map[f.FANCY_STONE]=N.STONE_LIGHT
L.tile_no_mesh=N.NO_MESH
L.tile_non_opaque=N.NON_OPAQUE
C.tile_no_mesh=N.NO_MESH
C.tile_non_opaque=N.NON_OPAQUE
var G=a.tile_map_identity=function(){var e={}
for(var r=0;r<256;++r)e[r]={def:r}
e.tile_no_mesh=e.tile_non_opaque=256
return e}()
function tileMapIdentityTinted(e,r){r=r||256
var a={}
var t={}
var i={}
for(var n=0;n<r;++n){a[n]=G[n]
t[n]=96
i[n]=n>=e?62:63}a.tile_rate=t
a.tile_override=i
a.tile_no_mesh=a.tile_non_opaque=r
return a}var U=a.priority_liquid={}
U[0]=1
U[N.WATER_FLOW]=2
U[N.WATER]=3
var B=a.priority_solid={}
B[N.GRASS]=1
B[N.TILLED]=2
B[N.DIRT]=3
function setMetalTints(e){y.equal(R.length,e.length-1)
for(var r=0;r<R.length;++r)v(R[r],e[r+1])}var H={}
function setUnreleasedTiles(){if(d())for(var e in H){L[e].def=H[e].def
L[e].face=H[e].face
delete H[e]}else for(var r in L){var a=L[r]
if(a.next_release&&!H[r]){H[r]={def:L[r].def,face:L[r].face}
a.def=L[N.STONE].def
a.face=L[N.STONE].face}}}},{"../common/ids":47,"../common/materials_common":48,"../glov/common/util":66,"../glov/common/vmath":68,"./atlas_params.json":1,"./autogen/liquid_tiles_data":2,"./autogen/tiles_data":3,"./context":9,"./tiles_const":42,assert:void 0}],42:[function(e,r,a){"use strict"
a.Tint=a.TILES=a.LIQUID_TILES=a.FuelRate=void 0
a.TILES={EMPTY:0,DIRT:1,GRASS:2,STONE:3,ORE_IN_STONE:4,COAL:5,WOOD:6,TILLED:8,TILLED_WATERED:9,SNOW:10,SAND:11,STONE_DARK:12,STONE_LIGHT:13,STONE_RED:14,DIRT_WITH_FLINT:16,WOOD_BARK:17,PLANKS_WOOD:18,BRICK_CLAY:19,BRICK_STONE:20,WOOD_LIGHT:21,WOOD_LIGHT_BARK:22,PLANKS_WOOD_LIGHT:23,WOOD_DARK:24,WOOD_DARK_BARK:25,PLANKS_WOOD_DARK:26,WOOD_RED:27,WOOD_RED_BARK:28,PLANKS_WOOD_RED:29,COLORED_HUE0:30,COLORED_HUE1:31,COLORED_HUE2:32,COLORED_HUE3:33,COLORED_HUE4:34,COLORED_HUE5:35,ORE_IN_STONE_LIGHT:36,ORE_IN_STONE_DARK:37,ORE_IN_STONE_RED:38,VEINIUM:39,ORE_IN_VEINIUM:40,CORAL1:41,CORAL2:42,PLATED_MUTTAL:43,PLATED_COPPER:44,PLATED_TIN:45,PLATED_BRONZE:46,PLATED_IRON:47,PLATED_SILVER:48,PLATED_EMBERYLLIUM:49,PLATED_GOLD:50,PLATED_BRIGHTSTEEL:51,PLATED_COBALT:52,PLATED_MYTHRIL:53,PLATED_AETHERSTONE:54,PLATED_AETHERSTEEL:55,LEAVES1:100,LEAVES2:101,LEAVES3:102,LEAVES4:103,LEAVES5:104,NON_OPAQUE:105,GLASS:110,OREDROP_COPPER:120,OREDROP_TIN:121,OREDROP_IRON:123,OREDROP_SILVER:124,OREDROP_EMBERYLLIUM:125,OREDROP_GOLD:126,OREDROP_COBALT:128,OREDROP_MYTHRIL:129,OREDROP_AETHERSTONE:130,INTANGIBLE:200,PASSABLE_LEAVES:200,POROUS:201,NO_MESH:220,INVISIBLE:222,PROP_VALUE:224,UNDIGABLE:224,PROP_BASE:224,PROP_MAX:239,EXPORT_LIQUID_BASE:240,AIR:255}
a.LIQUID_TILES={LIQUID_EMPTY:0,LIQUID_RESERVED:1,WATER:2,WATER_FLOW:3}
a.Tint=function(e){e[e["GRASS"]=1]="GRASS"
e[e["ORE"]=2]="ORE"
e[e["MAX"]=3]="MAX"
return e}({})
a.FuelRate=function(e){e[e["WOOD"]=10]="WOOD"
e[e["PLANKS"]=20]="PLANKS"
e[e["LEAVES"]=100]="LEAVES"
return e}({})},{}],43:[function(e,r,a){"use strict"
a.MODELS_BASEPATH=void 0
a.loadAsyncModelBinary=loadAsyncModelBinary
a.loadXRAW=loadXRAW
a.reloadXRAW=reloadXRAW
a.voxelDataXRAWStartup=voxelDataXRAWStartup
function _extends(){return(_extends=Object.assign?Object.assign.bind():function(e){for(var r=1;r<arguments.length;r++){var a=arguments[r]
for(var t in a)!{}.hasOwnProperty.call(a,t)||(e[t]=a[t])}return e}).apply(null,arguments)}var i=a.MODELS_BASEPATH="models/"
var M=e("assert")
var o=e("../glov/client/fetch").fetch
var t=e("../glov/client/filewatch").filewatchOn
var s=e("../glov/client/locate_asset").locateAsset
var n=e("../glov/client/webfs")
var v=n.webFSGetFile
var l=n.webFSGetFileNames
var f=e("../glov/common/util")
var u=f.merge
var c=f.nop
var _=e("../glov/common/vmath")
var b=_.unit_vec
var P=_.v3addScale
var C=_.v3copy
var x=_.v3iAdd
var k=_.v3iMax
var F=_.v3iMin
var G=_.v3set
var U=_.vec3
var B=_.zero_vec
var d=e("./context").contextThreadName
var H=e("./mesh_calc").generateSimpleLODMesh
var W=e("./palette").paletteGetOrLoad
var V=Math.max
var h="models_streamed/"
var p=4
var E=function(e){e[e["NOT_LOADED"]=0]="NOT_LOADED"
e[e["LOADING"]=1]="LOADING"
e[e["LOADED"]=2]="LOADED"
return e}(E||{})
function isVoxelModelShell(e){return!e.binary}var q={}
var z
var g=new Uint32Array(256)
function findLODColor(e,r,a){if(a.lod_color&&r[a.lod_color])return r[a.lod_color]
g.fill(0)
var t=e.data,i=e.size
var n=i[0],o=i[1],s=i[2]
var v=n*o
M(t)
for(var l=0,f=0;l<s;++l){var u=0===l||l===s-1
for(var c=0;c<o;++c){var _=u||0===c||c===o-1
for(var d=0;d<n;++d,++f){var h=t[f]
if(h)if(_||0===d||d===n-1||!t[f-1]||!t[f+1]||!t[f+n]||!t[f-n]||!t[f+v]||!t[f+v])g[h]++}}}var p=0
for(var E=1;E<256;++E)if(g[E]>g[p])p=E
return r[p]}function loadXRAW(e,r){var a=q[e]
if(!a||isVoxelModelShell(a))M(false,"Attempted to synchronously load nonexistent VoxelModel: "+e)
M(r)
M(r.palette)
var t=W(r.palette)
M(t)
M(t.tile_map)
var i=a.binary
var n=0
function eat(e){M.equal(i[n++],e)}var o=79===i[0]||67===i[0]||80===i[0]||84===i[0]
var s
var v
var l
var f=[0,0,0]
var u
var c=U()
if(r.origin_offset)C(c,r.origin_offset)
var _
if(r.for_baking){_=C(U(),r.bake_offset||B)
if(!r.origin_offset){var d=r.size||b
G(c,d[0]/2-_[0]/7,d[1]/2-_[1]/7,-_[2]/7)}}var h
var p=0
if(o){n++
s=i[n++]
v=i[n++]
l=i[n++]
var E=r.noscale||r.for_baking?1/7:1
if(80===i[u=0]){c[0]=i[n++]*E
c[1]=i[n++]*E
c[2]=i[n++]*E}if(84===i[0]){c[0]=i[n++]
c[1]=i[n++]
c[2]=i[n++];(h=U())[0]=i[n++]-c[0]
h[1]=i[n++]-c[1]
h[2]=i[n++]-c[2]
c[0]*=E
c[1]*=E
c[2]*=E}f[0]=i[n++]
f[1]=i[n++]
f[2]=i[n++]
if(_){x(_,f)
if(r.for_baking&&f[2]&&r.over_tile&&r.over_tile[4]){p=f[2]
_[2]-=p}}P(c,c,f,-E)
c[2]+=p*E}else{eat(88)
eat(82)
eat(65)
eat(87)
M.equal(i[n++],0)
var g=i[n++]
M(4===g)
M.equal(i[n++],8)
M.equal(i[n++],8)
s=i[n++]
eat(0)
eat(0)
eat(0)
v=i[n++]
eat(0)
eat(0)
eat(0)
l=i[n++]
eat(0)
eat(0)
eat(0)
u=i[n++]+(i[n++]<<8)
M(u<=256)
eat(0)
eat(0)}M(V(V(s,v),l)<128)
var m=new Uint8Array([s,v,l+p])
var T=z(m)
var A=T.minpos=new Uint8Array([s-1,v-1,l+p-1])
var S=T.maxpos=new Uint8Array([0,0,0])
var I=new Int8Array(3)
for(var R=0;R<l;++R){I[2]=R+p
for(var O=0;O<v;++O){I[1]=O
for(var D=0;D<s;++D){var L=i[n++]
if(L){I[0]=D
k(S,I)
F(A,I)
T.setUnchecked(I,L)}}}}if(n!==i.length)n+=4*u
T.tile_map=t.tile_map
T.updateGeometrySimple(_extends({},r,{tint_colors:t}))
var y
if(r.for_baking){M(T.baked_mesh_data)
M(_)
var w=findLODColor(T,t,r)
y={bake_offset:_,data:T.baked_mesh_data,lod_data:H(A,S,w)}}var N={baked:y,opts:r};(a.vmds=a.vmds||[]).push(N)
return{origin_offset:c,tool_pos:h,baked:y,vd:T,vmd:N}}function reloadModelVMDs(e,r){for(var a=0;a<r.length;++a){var t=r[a]
var i=loadXRAW(e,t.opts)
var n=i.baked,o=i.vmd
var s=r.pop()
M.equal(o,s)
var v=t.baked
if(v){u(v,n)
i.baked=v}if(t.reload_cb)t.reload_cb(i,t.reload_cb_payload)}}var m
function reloadXRAW(e,r){var a=0
r=r||false
function reloadAndCountModelVSDs(e){var r=q[e]
if(r&&r.status===E.LOADED&&r.vmds){reloadModelVMDs(e,r.vmds)
a+=r.vmds.length}}if(!e)Object.keys(q).forEach(function(e){if(q[e].streamed===r)reloadAndCountModelVSDs(e)})
else reloadAndCountModelVSDs(e)
console.log("["+d()+"] Reloaded "+a+" models")
if(a)m()}function loadModelBinary(e){var r=v(e)
var a=e.slice(i.length)
var t=q[a]
if(!t)q[a]={streamed:false,status:E.LOADED,attempts:0,last_attempt:0,binary:r}
else{M(!t.streamed)
t.binary=r}}var T
var A
function loadAsyncModelBinary(t,e,r){var i=q[t]
var a=Date.now()
var n=e||c
if(!i)i=q[t]={streamed:true,status:E.NOT_LOADED,attempts:0,last_attempt:0}
if(!r)if(i.status===E.LOADED){n()
return true}else if(i.status===E.LOADING){n("ERR_LOADING_IN_FLIGHT")
return false}else if(a-i.last_attempt<i.attempts*i.attempts*100){n("ERR_TOO_MANY_ATTEMPTS")
return false}if(A()){i.attempts=0
n("ERR_DISCONNECTED")
return false}i.status=E.LOADING
o({url:""+T+s(""+h+t),response_type:"arraybuffer"},function(e,r){M(i)
if(e){i.status=E.NOT_LOADED;++i.attempts
i.last_attempt=Date.now()
console.error("Failed to load model: "+t+": "+e)
if(i.attempts===p)M(false,"Exhausted attempts to load model: "+t+" ("+e+")")
n(e)
return}i.status=E.LOADED
var a=new Uint8Array(r)
i.binary=a
n()})
return false}function reloadModel(e){loadModelBinary(e)
reloadXRAW(e.slice(i.length))}function reloadAsyncModel(e){var r=e.slice(h.length)
var a=q[r]
if(a)a.attempts=0
loadAsyncModelBinary(r,function(e){if(e){console.error("Failed to reload model: "+r)
return}reloadXRAW(r,true)},true)}function voxelDataXRAWStartup(e){m=e.on_reload_cb
z=e.create_vd_cb
A=e.net_disconnected_cb
T=e.url_base
var r=l("models")
for(var a=0;a<r.length;++a)loadModelBinary(r[a])
t(i,reloadModel)
t(h,reloadAsyncModel)}},{"../glov/client/fetch":52,"../glov/client/filewatch":53,"../glov/client/locate_asset":55,"../glov/client/webfs":58,"../glov/common/util":66,"../glov/common/vmath":68,"./context":9,"./mesh_calc":24,"./palette":26,assert:void 0}],44:[function(e,r,a){"use strict"
e("../glov/client/worker_thread.js")
var t=e("./saplings_worker.js")
var i=e("./proc_gen_worker.js")
var n=e("./lods_worker.js")
var o=e("./mesh_worker.js")
e("./task_sched_worker.js").startup()
n.startup()
o.startup()
i.startup()
t.startup()},{"../glov/client/worker_thread.js":59,"./lods_worker.js":21,"./mesh_worker.js":25,"./proc_gen_worker.js":35,"./saplings_worker.js":38,"./task_sched_worker.js":40}],45:[function(e,r,a){"use strict"
a.WorldsFieldEncoding=a.VIEW_DIST=a.VA_SIZE=a.TRAP_ID_TO_ENT_TYPE=a.ENT_TYPE_TO_TRAP_ID=a.ENT_TOL_ROT=a.ENT_TOL_POS=void 0
a.entityPosRoundToEncoded=entityPosRoundToEncoded
a.entityWorldsCommonClass=entityWorldsCommonClass
var t
function _inheritsLoose(e,r){e.prototype=Object.create(r.prototype),_setPrototypeOf(e.prototype.constructor=e,r)}function _setPrototypeOf(e,r){return(_setPrototypeOf=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,r){return e.__proto__=r,e})(e,r)}var i=e("../glov/common/entity_base_common")
var n=i.EntityBaseCommon
var o=i.entityCommonRegisterFieldEncoding
var s=i.EntityFieldEncoding
var v=e("./globals").MEGACHUNK_VOXEL_SIZE
var l=Math.PI,c=Math.abs,_=Math.floor,d=Math.round
a.VA_SIZE=v
a.VIEW_DIST=200
var f=a.ENT_TOL_POS=.1
var u=a.ENT_TOL_ROT=.1
var h=a.ENT_TYPE_TO_TRAP_ID={llamoo:1}
a.TRAP_ID_TO_ENT_TYPE=function(){var e={}
for(var r in h)e[h[r]]=r
return e}()
function entityWorldsCommonClass(e){var r=function(i){_inheritsLoose(EntityWorldsCommon,i)
function EntityWorldsCommon(){var e
for(var r=arguments.length,a=new Array(r),t=0;t<r;t++)a[t]=arguments[t];(e=i.call.apply(i,[this].concat(a))||this).last_sent_pos=void 0
if(!e.data.pos)e.data.pos=[0,0,0,0,0,0]
e.last_sent_pos=e.data.pos.slice(0)
return e}return EntityWorldsCommon}(e)
r.prototype.is_player=false
r.prototype.area_locked=false
return r}(function(e){_inheritsLoose(EntityWorldsCommonDummy,e)
function EntityWorldsCommonDummy(){return e.apply(this,arguments)||this}})(entityWorldsCommonClass(n))
var p=a.WorldsFieldEncoding=function(e){e[e["EntityPos"]=s.Custom0]="EntityPos"
return e}({})
var E=[f/2,f/2,f/2,u/2,u/2,u/2]
var g=256/(2*l)
var m=2*l/256
var T=new Uint8Array(1)
var A=32
var S=1/A
function entityPosRoundToEncoded(e,r){var a=e.last_sent_pos
for(var t=0;t<3;++t)if(c(a[t]-r[t])>E[t]){var i=d(r[t]*A)
r[t]=i*S}}o(((t={})[p.EntityPos]={encoder:function encEntityPos(e,r,a,t){var i=a
var n=e.last_sent_pos
var o=0
for(var s=0;s<6;++s)if(!t)o|=1<<s
else if(c(n[s]-i[s])>E[s]){n[s]=i[s]
o|=1<<s}r.writeU8(o)
for(var v=0;v<3;++v)if(o&1<<v){var l=d(i[v]*A)
r.writeU8(255&l)
r.writeU8((65280&l)>>8)
r.writeU8((16711680&l)>>16)}for(var f=3;f<6;++f)if(o&1<<f){var u=_(i[f]*g)
if(u<0||u>=256){T[0]=u
u=T[0]}r.writeU8(u)}},decoder:function decEntityPos(e,r){var a=r||[0,0,0,0,0,0]
var t=e.readU8()
for(var i=0;i<3;++i)if(t&1<<i){var n=e.readU8()
var o=e.readU8()
var s=e.readU8()
if(s>=128)s|=65280
var v=s<<16|o<<8|n
a[i]=v*S}for(var l=3;l<6;++l)if(t&1<<l)a[l]=e.readU8()*m
return a}},t))},{"../glov/common/entity_base_common":62,"./globals":46}],46:[function(e,r,a){"use strict"
a.VOXELS_PER_M=a.TILE_PROP_MAX=a.TILE_PROP_BASE=a.TILE_INVISIBLE=a.TILE_GLASS=a.STACK_SIZE=a.SAFE_DIST_Z=a.SAFE_DIST=a.PLATFORM_MIN_SUPPORTED_VERSIONS=a.MIN_SUPPORTED_VERSION=a.MEGACHUNK_VOXEL_SIZE=a.MEGACHUNK_SIZE=a.MC_COUNT=a.ID_FACTOR=a.ID2=a.FAKE_PURCHASES=a.ENV_TEST2=a.ENV_TEST=a.ENV_STAGING=a.ENV_PRODUCTION=a.ENV_LOCAL=a.CURRENT_VERSION=a.CS3=a.CS2=a.CHUNK_SIZE=a.CHAT_MAX_LEN=void 0
var t=a.CHUNK_SIZE=16
a.CS2=t*t
a.CS3=t*t*t
a.VOXELS_PER_M=2
var i=a.ID_FACTOR=65536
a.ID2=i*i
var n=a.SAFE_DIST=i*t/4
a.SAFE_DIST_Z=n
var o=a.MEGACHUNK_SIZE=32
a.MEGACHUNK_VOXEL_SIZE=o*t
a.MC_COUNT=o*o*o
a.CURRENT_VERSION="0.145.0"
a.MIN_SUPPORTED_VERSION="0.145.0"
a.PLATFORM_MIN_SUPPORTED_VERSIONS={}
a.ENV_PRODUCTION="prod"
a.ENV_STAGING="staging"
a.ENV_TEST="test"
a.ENV_TEST2="test2"
a.ENV_LOCAL="local"
a.TILE_GLASS=110
a.TILE_INVISIBLE=222
a.TILE_PROP_BASE=224
a.TILE_PROP_MAX=239
a.CHAT_MAX_LEN=140
a.FAKE_PURCHASES=false
a.STACK_SIZE=100},{}],47:[function(e,r,a){"use strict"
function _extends(){return(_extends=Object.assign?Object.assign.bind():function(e){for(var r=1;r<arguments.length;r++){var a=arguments[r]
for(var t in a)!{}.hasOwnProperty.call(a,t)||(e[t]=a[t])}return e}).apply(null,arguments)}var t={TYPE_ITEM:1,TYPE_BLOCK:2,TYPE_CRAFT_CLASS:-1,TYPE_SETTLEMENT_UPGRADE:-2,TYPE_RECIPE:-3}
var i={ITEM_UNKNOWNID:-1,ITEM_PICKAX:1,ITEM_HATCHET:2,ITEM_SHOVEL:4,ITEM_HOE:5,ITEM_WAYGATE:6,ITEM_BAG:7,ITEM_PLANT:8,ITEM_SEEDS_CORN:9,ITEM_SEEDS_WHEAT:10,ITEM_CORN:11,ITEM_WHEAT:12,ITEM_FIBER:15,ITEM_CORD:16,ITEM_ROD:17,ITEM_TOOL_HEAD:18,ITEM_RODH:19,ITEM_RODV:20,ITEM_CHEST_MEDIUM:22,ITEM_DOOR:23,ITEM_TORCH:24,ITEM_FENCE:25,ITEM_HANDSTOOL:26,ITEM_BUCKET:27,ITEM_BLUEPRINT:28,ITEM_LIGHT_CUBE:29,ITEM_LIQUID:30,ITEM_LANTERN:31,ITEM_SHELF:32,ITEM_CHEST_TINY:33,ITEM_CHEST_SMALL:34,ITEM_CHEST_TALL:35,ITEM_FLOWERPOT:36,ITEM_STEPS:37,ITEM_TABLE_LARGE:38,ITEM_TABLE_SMALL:39,ITEM_CHAIR:40,ITEM_BENCH:41,ITEM_BED:42,ITEM_RUG:43,ITEM_LADDER:44,ITEM_ORE:45,ITEM_INGOT:46,ITEM_FURNACE_ORE:47,ITEM_FURNACE_GLASS:48,ITEM_SAWMILL:49,ITEM_OVEN:50,ITEM_WINDOW_SMALL:51,ITEM_WINDOW_MEDIUM:52,ITEM_WINDOW_LARGE:53,ITEM_DOOR_DOUBLE:54,ITEM_GEM:55,ITEM_STONECUTTER_SIMPLE:56,ITEM_STONECUTTER_ADVANCED:57,ITEM_FACTORY_DEBUG:58,ITEM_WORKBENCH:59,ITEM_COAL:60,ITEM_ANVIL:61,ITEM_DOWSER_ADVANCED:62,ITEM_TOOL_HEAD_CAST:63,ITEM_BERRY_BUSH_RED:64,ITEM_BERRY:65,ITEM_JUICER:66,ITEM_BOTTLE:67,ITEM_JUICE:68,ITEM_SPICE_PLANT:69,ITEM_SPICE:70,ITEM_CAMPFIRE:71,ITEM_SEEDS_TOMATO:72,ITEM_TOMATO:73,ITEM_SEEDS_CARROT:74,ITEM_SEEDS_PUMPKIN:75,ITEM_WATERING_SYSTEM:76,ITEM_WILD_CROP:77,ITEM_BREAD:78,ITEM_PUMPKIN:79,ITEM_CARROT:80,ITEM_PIE:81,ITEM_LEFTOVERS:82,ITEM_ROAST_VEGETABLES:83,ITEM_SANDWICH:84,ITEM_BERRY_BUSH_BLUE:85,ITEM_BERRY_BUSH_YELLOW:86,ITEM_MUSHROOM:87,ITEM_MILL:88,ITEM_FLOUR:89,ITEM_ENERGY_WELL:99,ITEM_PAINT_MIXER:100,ITEM_PAINT:101,ITEM_KILN:102,ITEM_DOWSER_SIMPLE:103,ITEM_SEEDS_SUGAR_CANE:104,ITEM_SUGAR_CANE:105,ITEM_SUGAR:106,ITEM_CROISSANT:107,ITEM_SIGNBOARD:108,ITEM_SIGNPOST:109,ITEM_PARTICLE_DEBUGGER:110,ITEM_BONFIRE:111,ITEM_BONFIRE_METAL:112,ITEM_BUZZERSTART:113,ITEM_BUZZERGOAL:114,ITEM_ACCESS_CONTROL:115,ITEM_VEINIUM_GRINDER:116,ITEM_INDICATOR:117,ITEM_SEASHELL:118,ITEM_CORAL_POWDER:119,ITEM_STARFISH:120,ITEM_LEAPGATE:121,ITEM_LEAPGATE_SHARD:122,ITEM_SEASHELL_PILE:123,ITEM_STARFISH_PILE:124,ITEM_ANEMONE:125,ITEM_ANEMONE_PILE:126,ITEM_ROAST_SEAFOOD:127,ITEM_SEA_CANDY:128,ITEM_DISC_CORAL:129,ITEM_CORAL_TUBES:130,ITEM_ALGAE:131,ITEM_SEEDS_CORAL_MUSHROOM:132,ITEM_ALGAE_SPORES:133,ITEM_CORAL_CRUNCH:134,ITEM_CACTORB:135,ITEM_CACTORB_SEEDS:136,ITEM_DOME:137,ITEM_DOMEBASE:138,ITEM_DOMEHORIZ:139,ITEM_DOMETOP:140,ITEM_DOMEWOOD:141,ITEM_DOMEWOODBASE:142,ITEM_DOMEWOODHORIZ:143,ITEM_DOMEWOODTOP:144,ITEM_GRASS:145,ITEM_CACTINY:146,ITEM_CACTINY_SEEDS:147,ITEM_GRASS_SPIKY:148,ITEM_SAPLING:149,ITEM_ARBORHEART:150,ITEM_BRANCHFORGE:151,ITEM_GROW:152,ITEM_BREAD_DECORATIVE:153,ITEM_BERRY_DECORATIVE:154,ITEM_ROD_WOOD_ALIAS:155,ITEM_RODH_WOOD_ALIAS:156,ITEM_RODV_WOOD_ALIAS:157,ITEM_ROD_METAL_ALIAS:158,ITEM_RODH_METAL_ALIAS:159,ITEM_RODV_METAL_ALIAS:160,ITEM_SIGNBOARD_METAL:161,ITEM_SIGNPOST_METAL:162,ITEM_LADDER_METAL:163,ITEM_CHEST_MEDIUM_METAL:164,ITEM_DOOR_DOUBLE_METAL:165,ITEM_DOOR_METAL:166,ITEM_LANTERN_METAL:167,ITEM_LIGHT_CUBE_METAL:168,ITEM_FENCE_METAL:169,ITEM_CHAIR_METAL:170,ITEM_TABLE_LARGE_METAL:171,ITEM_TABLE_SMALL_METAL:172,ITEM_CHAIN:173,ITEM_CHAINH:174,ITEM_DOOR_DOUBLE_GATE:175,ITEM_SIGNBOARD_STONE:176,ITEM_SIGNPOST_STONE:177,ITEM_ROD_STONE:178,ITEM_RODH_STONE:179,ITEM_RODV_STONE:180,ITEM_DOMESTONE:181,ITEM_DOMESTONEBASE:182,ITEM_DOMESTONEHORIZ:183,ITEM_DOMESTONETOP:184,ITEM_CUP_WOOD:185,ITEM_CUP_STONE:186,ITEM_CUP_METAL:187,ITEM_PLATE_WOOD:188,ITEM_PLATE_STONE:189,ITEM_PLATE_METAL:190,ITEM_VASE_WOOD:191,ITEM_VASE_METAL:192,ITEM_SHELF_METAL:193,ITEM_CHEST_MEDIUM_WOOD_ALIAS:194,ITEM_MUSHROOM_DECORATIVE:195,ITEM_CARROT_DECORATIVE:196,ITEM_CORAL_CRUNCH_DECORATIVE:197,ITEM_CROISSANT_DECORATIVE:198,ITEM_LEFTOVERS_DECORATIVE:199,ITEM_PIE_DECORATIVE:200,ITEM_ROAST_SEAFOOD_DECORATIVE:201,ITEM_ROAST_VEGETABLES_DECORATIVE:202,ITEM_SANDWICH_DECORATIVE:203,ITEM_SEA_CANDY_DECORATIVE:204,ITEM_SPICE_BOWL:205,ITEM_TOMATO_DECORATIVE:206,ITEM_JUICE_DECORATIVE:207,ITEM_CHEST_MEDIUM_METAL_ALIAS:208,ITEM_VASE_STONE:209,ITEM_MILK_BOTTLE:210,ITEM_MILK:211,ITEM_MILK_DECORATIVE:212,ITEM_CHEESE_PRESS:213,ITEM_CHEESE:214,ITEM_CHEESE_DECORATIVE:215,ITEM_PANCAKE:216,ITEM_PANCAKE_DECORATIVE:217,ITEM_GRILLED_CHEESE:218,ITEM_GRILLED_CHEESE_DECORATIVE:219,ITEM_PIZZA:220,ITEM_PIZZA_DECORATIVE:221,ITEM_BRUSH:222,ITEM_DOUGH:223,ITEM_ANIMAL_TRAP_EMPTY:224,ITEM_ANIMAL_TRAP_FULL:225,ITEM_SPAWNER:226,ITEM_CHEST_TINY_METAL:227,ITEM_CHEST_SMALL_METAL:228,ITEM_CHEST_TALL_METAL:229,ITEM_WHEAT_DECORATIVE:230,ITEM_TRIGGER_BUTTON:231,ITEM_TRIGGER_BUTTON_BASE:232,ITEM_TRIGGER_BUTTON_HORIZ:233,ITEM_TRIGGER_BUTTON_TOP:234,ITEM_TRIGGER_PRESSURE_2X1:235,ITEM_TRIGGER_PRESSURE_3X1:236,ITEM_TRIGGER_PRESSURE_4X1:237,ITEM_BENCH_METAL:238,ITEM_ROPE:239,ITEM_ROPEH:240,ITEM_DOOR_FENCE:241,ITEM_DOOR_FENCE_METAL:242,ITEM_TRIGGER_INDICATOR_PANEL:243,ITEM_TRIGGER_INDICATOR_LIGHT:244,ITEM_DOOR_TRAP:245,ITEM_DOOR_TRAP_METAL:246,ITEM_TRIGGER_AREA_PROXY:247,ITEM_ENTITY_PROXY:998,ITEM_BLOCK_PREVIEW:999,ITEM_TEST00:1e3,ITEM_TEST01:1001,ITEM_TEST02:1002,ITEM_TEST03:1003,ITEM_TEST04:1004,ITEM_TEST05:1005,ITEM_TEST06:1006,ITEM_TEST07:1007,ITEM_TEST08:1008,ITEM_TEST09:1009,ITEM_TEST10:1010,ITEM_TEST11:1011,ITEM_TEST12:1012,ITEM_TEST13:1013,ITEM_TEST14:1014}
var n=[]
var o=_extends({ITEM_ID_CODE_NAME:n,INV_ELEM_NAME:t},t,{INV_ITEM_NAME:i},i)
r.exports=o;(function(){for(var e in i){var r=i[e]
n[r]=e}})()},{}],48:[function(e,r,a){"use strict"
a.UNRELEASED_ATTR1=a.Mat=a.CraftClass=void 0
a.CraftClass=function(e){e[e["FUEL"]=1]="FUEL"
e[e["WOOD_RAW"]=2]="WOOD_RAW"
e[e["STONE_RAW"]=3]="STONE_RAW"
e[e["REPAIRABLE"]=4]="REPAIRABLE"
e[e["INGREDIENT"]=5]="INGREDIENT"
e[e["GRINDABLE"]=6]="GRINDABLE"
e[e["SCALED_INGOT"]=7]="SCALED_INGOT"
e[e["BAKED_FOOD"]=8]="BAKED_FOOD"
e[e["WOOD_PLANK"]=9]="WOOD_PLANK"
e[e["FARMING_SEED"]=10]="FARMING_SEED"
e[e["BRICK"]=11]="BRICK"
e[e["CEREAL_GRAIN"]=12]="CEREAL_GRAIN"
e[e["VEGETABLE"]=13]="VEGETABLE"
e[e["PIE_FILLING"]=14]="PIE_FILLING"
e[e["SEAFOOD"]=15]="SEAFOOD"
e[e["SANDWICH_FILLING"]=16]="SANDWICH_FILLING"
e[e["PAINT_COLOR"]=17]="PAINT_COLOR"
e[e["ROD_WOOD"]=18]="ROD_WOOD"
e[e["ROD_METAL"]=19]="ROD_METAL"
return e}({})
a.Mat=function(e){e[e["NONE"]=0]="NONE"
e[e["ANY"]=-99]="ANY"
e[e["LEAF"]=1]="LEAF"
e[e["LIGHT_WOOD"]=4]="LIGHT_WOOD"
e[e["WOOD"]=2]="WOOD"
e[e["RED_WOOD"]=5]="RED_WOOD"
e[e["DARK_WOOD"]=3]="DARK_WOOD"
e[e["FLINT"]=100]="FLINT"
e[e["ROCK"]=101]="ROCK"
e[e["STONE"]=102]="STONE"
e[e["CORAL"]=105]="CORAL"
e[e["FANCY_STONE"]=104]="FANCY_STONE"
e[e["UNUSED_STONE"]=103]="UNUSED_STONE"
e[e["SAND"]=201]="SAND"
e[e["DIRT"]=200]="DIRT"
e[e["MUTTAL"]=311]="MUTTAL"
e[e["COAL"]=500]="COAL"
e[e["COPPER"]=300]="COPPER"
e[e["TIN"]=302]="TIN"
e[e["BRONZE"]=303]="BRONZE"
e[e["IRON"]=301]="IRON"
e[e["SILVER"]=304]="SILVER"
e[e["EMBERYLLIUM"]=305]="EMBERYLLIUM"
e[e["GOLD"]=306]="GOLD"
e[e["BRIGHTSTEEL"]=307]="BRIGHTSTEEL"
e[e["COBALT"]=308]="COBALT"
e[e["MYTHRIL"]=309]="MYTHRIL"
e[e["AETHERSTONE"]=310]="AETHERSTONE"
e[e["AETHERSTEEL"]=390]="AETHERSTEEL"
e[e["REGULAR"]=397]="REGULAR"
e[e["FAST"]=398]="FAST"
e[e["SUPER"]=399]="SUPER"
e[e["ANY_INGREDIENT"]=400]="ANY_INGREDIENT"
e[e["TOMATO"]=401]="TOMATO"
e[e["PUMPKIN"]=402]="PUMPKIN"
e[e["CARROT"]=403]="CARROT"
e[e["RED_BERRY"]=404]="RED_BERRY"
e[e["BLUE_BERRY"]=405]="BLUE_BERRY"
e[e["YELLOW_BERRY"]=406]="YELLOW_BERRY"
e[e["LABEL"]=407]="LABEL"
e[e["HOT"]=408]="HOT"
e[e["PUNGENT"]=409]="PUNGENT"
e[e["SAVORY"]=410]="SAVORY"
e[e["BREAD"]=411]="BREAD"
e[e["BROWN_MUSHROOM"]=412]="BROWN_MUSHROOM"
e[e["LUMINESCENT_MUSHROOM"]=413]="LUMINESCENT_MUSHROOM"
e[e["RED_MUSHROOM"]=414]="RED_MUSHROOM"
e[e["CORN"]=415]="CORN"
e[e["CORAL_MUSHROOM"]=416]="CORAL_MUSHROOM"
e[e["STARFISH"]=417]="STARFISH"
e[e["ANEMONE"]=418]="ANEMONE"
e[e["MINT_ALGAE"]=419]="MINT_ALGAE"
e[e["JADE_ALGAE"]=420]="JADE_ALGAE"
e[e["BUBBLEGUM_ALGAE"]=421]="BUBBLEGUM_ALGAE"
e[e["INDIGO_ALGAE"]=422]="INDIGO_ALGAE"
e[e["ULTRAMARINE_ALGAE"]=423]="ULTRAMARINE_ALGAE"
e[e["RUBY_CACTORB"]=424]="RUBY_CACTORB"
e[e["KYANITE_CACTORB"]=425]="KYANITE_CACTORB"
e[e["LIZARDITE_CACTINY"]=426]="LIZARDITE_CACTINY"
e[e["AMETHYST_CACTINY"]=427]="AMETHYST_CACTINY"
e[e["CORAL_POWDER"]=428]="CORAL_POWDER"
e[e["SUGAR"]=429]="SUGAR"
e[e["FLOUR"]=430]="FLOUR"
e[e["RED"]=501]="RED"
e[e["ORANGE"]=502]="ORANGE"
e[e["YELLOW"]=503]="YELLOW"
e[e["GREEN"]=504]="GREEN"
e[e["BLUE"]=505]="BLUE"
e[e["PURPLE"]=506]="PURPLE"
return e}({})
a.UNRELEASED_ATTR1={}},{}],49:[function(e,r,a){"use strict"
a.MAX_ENTS_PER_MEGACHUNK=void 0
a.chunkIdFromWorldPos=chunkIdFromWorldPos
a.chunkPosFromId=chunkPosFromId
a.isSpoiled=isSpoiled
a.megachunkIdFromWorldPos=megachunkIdFromWorldPos
a.parseChunkId=parseChunkId
a.parseWorldPos=parseWorldPos
a.posPairFromWorldPos=posPairFromWorldPos
a.spoil=spoil
a.unspoil=unspoil
a.MAX_ENTS_PER_MEGACHUNK=25
var v=e("assert")
var t=e("../common/globals")
var i=t.CHUNK_SIZE
var n=t.ID2
var o=t.ID_FACTOR
var l=t.MC_COUNT
var f=t.MEGACHUNK_SIZE
var s=t.MEGACHUNK_VOXEL_SIZE
var u=Math.floor,c=Math.round
var _=new Int32Array(3)
var d=new Int32Array(3)
var h=new Int32Array(3)
var p={chunk_pos:_,mchunk_pos:d,local_pos:h,mcid:0}
function chunkPosFromId(e){_[2]=c(e/n)
e-=_[2]*n
_[1]=c(e/o)
e-=_[1]*o
_[0]=e
return _}function parseChunkId(e){chunkPosFromId(e)
d[0]=u(_[0]/f)
d[1]=u(_[1]/f)
d[2]=u(_[2]/f)
h[0]=_[0]-d[0]*f
h[1]=_[1]-d[1]*f
h[2]=_[2]-d[2]*f
p.mcid=(d[2]*o+d[1])*o+d[0]
return p}function chunkIdFromWorldPos(e){_[0]=u(e[0]/i)
_[1]=u(e[1]/i)
_[2]=u(e[2]/i)
return(_[2]*o+_[1])*o+_[0]}var E={chunk_pos:_,local_pos:h,chunk_id:0,idx:0}
function posPairFromWorldPos(e){E.chunk_id=chunkIdFromWorldPos(e)
h[0]=e[0]-_[0]*i
h[1]=e[1]-_[1]*i
h[2]=e[2]-_[2]*i
E.idx=(h[2]*i+h[1])*i+h[0]
return E}function megachunkIdFromWorldPos(e){d[0]=u(e[0]/s)
d[1]=u(e[1]/s)
d[2]=u(e[2]/s)
return(d[2]*o+d[1])*o+d[0]}var g={chunk_pos:_,mchunk_pos:d,local_pos:h,chunk_id:0,mcid:0}
function parseWorldPos(e){g.chunk_id=chunkIdFromWorldPos(e)
d[0]=u(_[0]/f)
d[1]=u(_[1]/f)
d[2]=u(_[2]/f)
h[0]=_[0]-d[0]*f
h[1]=_[1]-d[1]*f
h[2]=_[2]-d[2]*f
g.mcid=(d[2]*o+d[1])*o+d[0]
return g}function isSpoiled(e,r){var a=(r[2]*f+r[1])*f+r[0]
v(a>=0&&a<l)
var t=false
var i=0
var n=0
while(n<=a){n+=e[i++]
t=!t}return!t}function setPristine(e,r,a){var t=(r[2]*f+r[1])*f+r[0]
v(t>=0&&t<l)
var i=false
var n=0
var o=0
var s=0
while(o<=t){s=o
o+=e[n++]
i=!i}if(i===a)return false
e[--n]--
if(t===o-1){if(n===e.length-1)e.push(1)
else e[n+1]++
if(!e[n]&&0!==n){e[n-1]+=e[n+1]
e.splice(n,2)}}else if(t===s)if(0===n){v(!a)
e.splice(n,0,0,1)}else e[n-1]++
else{e.splice(n+1,0,1,o-t-1)
e[n]=t-s}return true}function spoil(e,r){return setPristine(e,r,false)}function unspoil(e,r){return setPristine(e,r,true)}},{"../common/globals":46,assert:void 0}],50:[function(D,e,L){(function(O){(function(){"use strict"
L.UNCHUNKED_ID=L.TRANS_INV_PLAYER=L.TRANS_INV_EQUIP=L.TRANSACT_VOXEL_SET_RLE=L.TRANSACT_VOXEL_SET=L.TRANSACT_VOLUME_MOD=L.TRANSACT_USER_ATTRIB=L.TRANSACT_STAT=L.TRANSACT_SETTLEMENT_PROGRESS=L.TRANSACT_PROP_SET=L.TRANSACT_PROP_MOD=L.TRANSACT_PROP_INV_MOD=L.TRANSACT_PROP_CHAT=L.TRANSACT_PRISTINE=L.TRANSACT_LEAPGATE_PROGRESS=L.TRANSACT_ITEM_ANIM_FX=L.TRANSACT_ITEM_ANIM=L.TRANSACT_INV_MOD=L.TRANSACT_INV_ATTRIB=L.TRANSACT_BLUEBOX_INFO=L.TRANSACT_BAG_ADD=L.TORCH_INCREASE=L.TORCH_DECREASE=L.SUN_INCREASE=L.SUN_DECREASE=L.LIGHT_INCREASE=L.LIGHT_DECREASE=L.ANIM_TYPE_POS=L.ANIM_TYPE_PLAYER=L.ANIM_STYLE_PHYS=L.ANIM_STYLE_BEAM=void 0
L.VoxelDataBase=VoxelDataBase
L.ZMAP_UNKNOWN=L.ZMAP_UNDERGROUND=L.ZMAP_MAX=void 0
L.ZMap=ZMap
L.createUtilVD=createUtilVD
L.resetDayIndex=resetDayIndex
L.voxelDataCreateEmpty=voxelDataCreateEmpty
L.voxel_data_mem_tracker=void 0
L.zmapDeserialize=zmapDeserialize
L.zmapSerialize=zmapSerialize
var f=D("assert")
var s=D("../glov/common/util").deepEqual
var e=D("../common/globals")
var n=e.CHUNK_SIZE
var o=e.CS2
var h=e.TILE_PROP_BASE
var u=Math.ceil,c=Math.max
var a=L.voxel_data_mem_tracker={count:0,bytes:0}
L.TRANSACT_PRISTINE="pristine"
L.TRANSACT_VOXEL_SET="set"
L.TRANSACT_VOXEL_SET_RLE="sx2"
L.TRANSACT_PROP_SET="prop"
L.TRANSACT_BAG_ADD="bag"
L.TRANSACT_INV_MOD="inv"
L.TRANSACT_PROP_INV_MOD="pinv"
L.TRANSACT_INV_ATTRIB="iattr"
L.TRANSACT_USER_ATTRIB="uattr"
L.TRANSACT_PROP_MOD="pmod"
L.TRANSACT_ITEM_ANIM="anim"
L.TRANSACT_ITEM_ANIM_FX="anfx"
L.TRANSACT_STAT="stat"
L.TRANSACT_SETTLEMENT_PROGRESS="sprog"
L.TRANSACT_VOLUME_MOD="volm"
L.TRANSACT_BLUEBOX_INFO="bbinfo"
L.TRANSACT_LEAPGATE_PROGRESS="lgprog"
L.TRANSACT_PROP_CHAT="pcht"
L.TRANS_INV_PLAYER=1
L.TRANS_INV_EQUIP=2
L.ANIM_STYLE_PHYS=1
L.ANIM_STYLE_BEAM=2
L.ANIM_TYPE_PLAYER=1
L.ANIM_TYPE_POS=2
var p=11
var t=L.UNCHUNKED_ID=32768
var r=L.ZMAP_UNKNOWN=-32768
L.ZMAP_MAX=32767
f(r<0)
L.ZMAP_UNDERGROUND="underground"
var i=L.SUN_INCREASE=1
var v=L.SUN_DECREASE=2
var l=L.TORCH_INCREASE=4
var _=L.TORCH_DECREASE=8
L.LIGHT_INCREASE=i|l
L.LIGHT_DECREASE=v|_
var d=new Int8Array([n,n,n])
function VoxelDataBase(e,r,a,t,i,n){this.pos=new Int32Array(3)
this.pos_world=new Int32Array(3)
this.mem_tracker=n
this.mem_tracker.count++
this.baseInit(e,r,a,t,i)}VoxelDataBase.prototype.baseInit=function(e,r,a,t,i){this.pos[0]=e
this.pos[1]=r
this.pos[2]=a
this.pos_world[0]=e*n
this.pos_world[1]=r*n
this.pos_world[2]=a*n
this.chunk_id=t
this.size=i||d
this.byte_size=this.size[0]*this.size[1]*this.size[2]
this.stride1=this.size[0]
this.stride2=this.size[0]*this.size[1]
this.data=null
this.liquid=null
this.props=null
this.setMemUsage(0)}
VoxelDataBase.prototype.setMemUsage=function(e){if(e!==this.mem_last_bytes){this.mem_tracker.bytes+=e-(this.mem_last_bytes||0)
this.mem_last_bytes=e}}
function createUtilVD(e){var r=new VoxelDataBase(0,0,0,t,e,a)
r.alloc()
return r}function voxelDataCreateEmpty(e){return new VoxelDataBase(0,0,0,t,e,a)}function serializeUInt8Array(e,r,a){if(!r)e.push(a,0)
else{var t=r[0]
var i=1
for(var n=1;n<a;++n)if(r[n]!==t){e.push(i,t)
i=1
t=r[n]}else i++
e.push(i,t)}}function deserializeUInt8ArrayFromBuffer(e,r,a){var t=r.str,i=r.offs
var n
function getc(){var e=t[i++]
if(e<=127)return e
else if(e>=192&&e<224)return(31&e)<<6|63&t[i++]
else if(e>=224&&e<240)return(15&e)<<12|(63&t[i++])<<6|63&t[i++]
else{n="Bad character"
return 0}}var o=i
var s=getc()
var v=getc()
if(n)return n
var l
if(!v&&s===a)l=null
else{i=o
l=new Uint8Array(a)
var f=0
for(;i<t.length&&f<a;){var u=getc()
var c=getc()
if(n)return n
if(f+u>a)return"overflow"
while(u){l[f++]=c
u--}}}r.offs=i
e.data=l
return null}function deserializeUInt8Array(e,r,a){var t=r.str
var i=t.charCodeAt(r.offs)
if(!t.charCodeAt(r.offs+1)&&i===a){r.offs+=2
return e.data=null}var n=new Uint8Array(a)
var o=0
for(;r.offs<t.length&&o<a;r.offs+=2){var s=t.charCodeAt(r.offs)
var v=t.charCodeAt(r.offs+1)
if(o+s>a)return"overflow"
while(s){n[o++]=v
s--}}e.data=n
return null}var E
var g
var m
if("undefined"===typeof process){E=function utf8FromBuffer(){f(false)}
g=function bufferAlloc(e){return new Uint8Array(e)}
m=function bufferClone(e,r,a){return e.slice(0,a)}}else{f(O.alloc(1)instanceof Uint8Array)
E=function utf8FromBuffer(e,r){return O.from(e.buffer,e.byteOffset+r,e.byteLength-r).toString("utf8")}
g=function bufferAlloc(e){return O.alloc(e)}
m=function bufferClone(e,r,a){return O.from(e.slice(r,a))}}VoxelDataBase.prototype.deserialize=function(e,r){if(!e)return false
var a=e instanceof Uint8Array
var t=a?e[0]:e.charCodeAt(0)
if(t!==p&&10!==t)return false
var i={str:e,offs:1}
var n={}
var o=a?deserializeUInt8ArrayFromBuffer:deserializeUInt8Array
var s=o(n,i,this.byte_size)
if(s){console.error(s)
return false}this.data=n.data
if(s=o(n,i,this.byte_size)){console.error(s)
return false}this.liquid=n.data
var v=0
if(this.data)v+=this.byte_size
if(this.liquid)v+=this.byte_size
if(i.offs!==e.length){if(!this.props)this.props={}
var l
if(a)l=E(e,i.offs)
else l=e.slice(i.offs)
v+=l.length
var f
try{f=JSON.parse(l)}catch(e){}if(!Array.isArray(f)||!f.length){console.error("invalid prop_list")
return false}if(r&&!this.data)this.alloc()
for(var u=0;u<f.length;++u){var c=f[u]
if(!Array.isArray(c)||4!==c.length){console.error("invalid prop_entry")
return false}var _=this.deserializeProp(c)
if(!_){console.error("deserializeProp failed")
return false}var d=_.pos[2]*this.stride2+_.pos[1]*this.stride1+_.pos[0]
if((this.props[d]=_).baked){if(!this.baked_props)this.baked_props={}
this.baked_props[d]=_.baked}if(_.draw){if(!this.drawable_props)this.drawable_props={}
this.drawable_props[d]=_}if(r&&this.data[d]!==h)this.data[d]=h}}this.setMemUsage(v)
return true}
var T=null
var A=0
var S
function workBufWriteUTF8(e){if(e<=127)T[S++]=e
else if(e<=2047){T[S++]=e>>6|192
T[S++]=63&e|128}else if(e<=65535){T[S++]=e>>12|224
T[S++]=e>>6&63|128
T[S++]=63&e|128}else f(false,"Invalid character: "+e)}VoxelDataBase.prototype.serialize=function(e,r){f(!this.disposed)
var a=[p]
serializeUInt8Array(a,this.data,this.byte_size)
serializeUInt8Array(a,this.liquid,this.byte_size)
var t=""
if(this.props){var i=[]
for(var n in this.props)i.push(this.serializeProp(this.props[n]))
if(i.length)t=JSON.stringify(i)}if(r){var o=0
if(this.data)o+=this.byte_size
if(this.liquid)o+=this.byte_size
o+=t.length
this.setMemUsage(o)}if(e){var s=3*a.length+4*t.length
if(s>A){A=c(u(1.5*A),s)
T=g(A)}for(var v=S=0;v<a.length;++v)workBufWriteUTF8(a[v])
for(var l=0;l<t.length;++l)workBufWriteUTF8(t.charCodeAt(l))
f(S<A)
return m(T,0,S)}else return""+String.fromCharCode.apply(null,a)+t}
var I=new Uint8Array([0])
function unit8ArrayEquals(e,r){r=r||I
var a=c((e=e||I).length,r.length)
for(var t=0;t<a;++t)if((e[t]||0)!==(r[t]||0))return false
return true}VoxelDataBase.prototype.equals=function(e){f(!this.disposed)
f(!e.disposed)
if(!unit8ArrayEquals(this.data,e.data))return false
if(!unit8ArrayEquals(this.liquid,e.liquid))return false
var r=this.props||{}
var a=e.props||{}
for(var t in r){var i=r[t]
var n=a[t]
if(!n)return false
i=i.toJSON()
n=n.toJSON()
if(!s(i,n))return false}for(var o in a)if(!r[o])return false
return true}
VoxelDataBase.prototype.get=function(e,r){if(e[0]<0||e[1]<0||e[2]<0||e[0]>=this.size[0]||e[1]>=this.size[1]||e[2]>=this.size[2])return 0
var a=e[2]*this.stride2+e[1]*this.stride1+e[0]
if(r)return this.liquid[a]
else return this.data[a]}
VoxelDataBase.prototype.set=function(e,r,a){f(!(e[0]<0||e[1]<0||e[2]<0||e[0]>=this.size[0]||e[1]>=this.size[1]||e[2]>=this.size[2]))
var t=e[2]*this.stride2+e[1]*this.stride1+e[0]
if(a)this.liquid[t]=r
else this.data[t]=r}
VoxelDataBase.prototype.getDirect=function(e,r){var a=r?this.liquid:this.data
if(!a)return null
return a[e]}
VoxelDataBase.prototype.getProp=function(e){if(!this.props||e[0]<0||e[1]<0||e[2]<0||e[0]>=this.size[0]||e[1]>=this.size[1]||e[2]>=this.size[2])return null
return this.props[e[2]*this.stride2+e[1]*this.stride1+e[0]]}
VoxelDataBase.prototype.getPropDirect=function(e){if(!this.props)return null
return this.props[e]}
VoxelDataBase.prototype.alloc=function(e){if(e){if(!this.liquid)this.liquid=new Uint8Array(this.byte_size)}else if(!this.data)this.data=new Uint8Array(this.byte_size)}
function ZMap(e){this.data=e||new Int16Array(o)}var R=32
function zmapDeserialize(e,r){if(r.charCodeAt(0)!==R)return"bad version"
if(e)f.equal(e.length,o)
var a=0
for(var t=1;t<r.length;){var i=r.charCodeAt(t++)-33
if(-1===i)i=-(r.charCodeAt(t++)-33)
var n=r.charCodeAt(t++)-31
if(a+n>o)return"overflow"
if(e)while(n){e[a++]=i;--n}else a+=n}if(a!==o)return"underflow"
return null}function zmapSerialize(e){f(e instanceof Int16Array)
f.equal(e.length,o)
var r=[R]
var a=e[0]
var t=0
for(var i=0;i<o;++i){if(e[i]!==a){if(a<0){r.push(32)
a*=-1}r.push(a+33)
r.push(t+31)
a=e[i]
t=0}++t}if(a<0){r.push(32)
a*=-1}r.push(a+33)
r.push(t+31)
return String.fromCharCode.apply(null,r)}function resetDayIndex(e){return 1}}).call(this)}).call(this,D("buffer").Buffer)},{"../common/globals":46,"../glov/common/util":66,assert:void 0,buffer:void 0}],51:[function(e,r,a){"use strict"
a.WAYGATE_NAME_LEN=a.WAYGATE_MAX_VISUAL_SIZE=a.WAYGATE_ID_LEN=a.MAX_WAYGATE_TARGETS=a.MAX_WAYGATES=a.FLAT_SEED_WATER=a.FLAT_SEED_GRASS_ON_STONE=a.FLAT_SEED_EMPTY=void 0
a.waygateImagePath=waygateImagePath
a.waygate_valid_regex=a.waygate_invalid_regex=a.waygate_invalid_ids=void 0
var t
var i=a.FLAT_SEED_GRASS_ON_STONE=2
var n=a.FLAT_SEED_WATER=4
var o=a.FLAT_SEED_EMPTY=225
a.MAX_WAYGATES=1e3
a.WAYGATE_NAME_LEN=32
a.WAYGATE_MAX_VISUAL_SIZE={font_height:24,width:320}
a.WAYGATE_ID_LEN=16
a.MAX_WAYGATE_TARGETS=100
a.waygate_valid_regex=/^[a-z0-9_]{1,16}$/
a.waygate_invalid_regex=/^__.*__$/
a.waygate_invalid_ids={info:1,admin:1,manage:1,share:1,players:1,stats:1,connect:1,undefined:1}
var v=((t={})[i]="grass",t[n]="water",t[o]="empty",t[10]="snow",t[11]="sand",t[3]="stone",t[12]="stone_dark",t[13]="stone_light",t[14]="stone_red",t[5]="coal",t[41]="coral1",t[42]="coral2",t)
function waygateImagePath(e,r,a){var t=(e=e||{}).waygates||{}
if(!t[a=a||"default"])a="default"
var i=t[a]&&t[a].imgid
var n
if(i){var o=e.image&&e.image.sets&&e.image.sets[i]
var s=o&&o[r]
if(s)n=""+(o.prefix||"")+s}if(!n){n="img/placeholder/"
if("flat"===e.world_type)n+="flat_"+(v[e.seed]||"stone")
else n+="procgen"
n+="_"+r+"."+("thumb"===r?"png":"jpg")}return n}},{}],52:[function(e,r,a){"use strict"
a.ERR_TIMEOUT=a.ERR_CONNECTION=void 0
a.fetch=fetch
a.fetchDelaySet=fetchDelaySet
var d=e("assert")
var h=Math.random,p=Math.round
var E=a.ERR_CONNECTION="ERR_CONNECTION"
var g=a.ERR_TIMEOUT="ERR_TIMEOUT"
var m=0
var T=0
function fetchDelaySet(e,r){m=e
T=r}var t=/\/\/[^/]+\/([^?#]+)/
var i=/([^?#]+)/
function labelFromURL(e){var r=e.match(t)
if(r)return r[1]
return(r=e.match(i))?r[1]:e}function fetch(e,a){var t=false
var i
function done(e,r){if(t)return
t=true
if(i)clearTimeout(i)
a(e,r)}var r=e.method,n=e.url,o=e.response_type,s=e.label,v=e.body,l=e.headers,f=void 0===l?{}:l,u=e.timeout
r=r||"GET"
d(n)
s=s||labelFromURL(n)
var c=new XMLHttpRequest
c.open(r,n,true)
if(u){c.timeout=u
i=setTimeout(function(){i=setTimeout(function(){profilerStart("fetch_timeout:"+s)
done(g)
profilerStop()},u)},u)}if(o&&"json"!==o)c.responseType=o
for(var _ in f)c.setRequestHeader(_,f[_])
c.onload=function(){profilerStart("fetch_onload:"+s)
if(0!==c.status&&c.status<200||c.status>=300){var e
if("arraybuffer"!==o)try{e=c.responseText}catch(e){}done(String(c.status),e||"")}else if("json"===o){var r
var a
try{r=c.responseText
a=JSON.parse(r)}catch(e){console.error("Received invalid JSON response from "+n+": "+(r||"<empty response>"))
done(e)
profilerStop()
return}done(null,a)}else if("arraybuffer"===o)if(c.response)done(null,c.response)
else done("empty response")
else done(null,c.responseText)
profilerStop()}
c.onabort=c.onerror=function(){profilerStart("fetch_onerror:"+s)
done(E)
profilerStop()}
c.ontimeout=function(){profilerStart("fetch_ontimeout:"+s)
done(g)
profilerStop()}
if(void 0!==v)if("object"===typeof v){c.setRequestHeader("Content-Type","application/json")
v=JSON.stringify(v)}else v=String(v)
if(m||T)setTimeout(c.send.bind(c,v),m+p(h()*T))
else c.send(v)}},{assert:void 0}],53:[function(e,r,a){"use strict"
a.filewatchMessageHandler=filewatchMessageHandler
a.filewatchOn=filewatchOn
a.filewatchStartup=filewatchStartup
a.filewatchTriggerChange=filewatchTriggerChange
var t=e("assert")
var n=e("./locate_asset").locateAssetDisableHashing
var o={}
var s=[]
function filewatchOn(e,r){if("."===e[0]){t(!o[e])
o[e]=r}else s.push([e,r])}var v
function filewatchMessageHandler(e){v=e}function onFileChange(e){console.log("FileWatch change: "+e)
n()
var r=e.lastIndexOf(".")
var a=false
if(-1!==r){var t=e.slice(r)
if(o[t])if(false!==o[t](e))a=true}for(var i=0;i<s.length;++i)if(e.match(s[i][0]))if(false!==s[i][1](e))a=true
if(v&&a)v("Reloading: "+e)}function filewatchTriggerChange(e){onFileChange(e)}function filewatchStartup(e){e.onMsg("filewatch",onFileChange)}},{"./locate_asset":55,assert:void 0}],54:[function(e,r,a){"use strict"
var v=Math.max,l=Math.min,f=Math.floor
a.rgbToHSV=function rgbToHSV(e,r){var a=r[0]
var t=r[1]
var i=r[2]
var n=l(a,t,i)
var o=v(a,t,i)
var s=(e[2]=o)-n
if(0!==s)e[1]=s/o
else{e[1]=0
e[0]=0
return}if(a===o)e[0]=(t-i)/s
else if(t===o)e[0]=2+(i-a)/s
else e[0]=4+(a-t)/s
e[0]*=60
if(e[0]<0)e[0]+=360}
a.hsvToRGB=function hsvToRGB(e,r,a,t){if(0===a){e[0]=e[1]=e[2]=t
return e}if((r/=60)>=6)r-=6
var i=f(r)
var n=r-i
var o=t*(1-a)
var s=t*(1-a*n)
var v=t*(1-a*(1-n))
switch(i){case 0:e[0]=t
e[1]=v
e[2]=o
break
case 1:e[0]=s
e[1]=t
e[2]=o
break
case 2:e[0]=o
e[1]=t
e[2]=v
break
case 3:e[0]=o
e[1]=s
e[2]=t
break
case 4:e[0]=v
e[1]=o
e[2]=t
break
default:e[0]=t
e[1]=o
e[2]=s}return e}},{}],55:[function(e,r,a){"use strict"
a.locateAsset=locateAsset
a.locateAssetAddHostMapping=locateAssetAddHostMapping
a.locateAssetDisableHashing=locateAssetDisableHashing
a.locateAssetSetProxyPath=locateAssetSetProxyPath
a.unlocatePaths=unlocatePaths
var o="undefined"===typeof window?{}:window.glov_asset_mappings
var s=o&&o.asset_dir||""
var t=function(){if("undefined"===typeof window)return{}
try{localStorage.setItem("test","test")
localStorage.removeItem("test")
return localStorage}catch(e){return{}}}()
var i="asset_hashing_disabled_until"
if(Number(t[i])>Date.now()){console.log("Disabling asset mappings due to auto-reload.")
o={}}var v=""
function locateAssetSetProxyPath(e){v=e}var l=[]
function locateAssetAddHostMapping(e,r){l.push([e,r])}function locateAsset(e){if(!o)return e
var r=o[e]
if(!r){if(e.includes("://"))for(var a=0;a<l.length;++a){var t=l[a]
if(e.startsWith(t[0]))e=t[1]+e.slice(t[0].length)}else if(v)return""+v+e
return e}var i=s+"/"+r
var n=e.lastIndexOf(".")
if(-1!==n)i+=e.slice(n)
if(v)i=""+v+i
return i}function locateAssetDisableHashing(){o={}
t[i]=String(Date.now()+5e3)}function unlocatePaths(e){var a=Object.create(null)
for(var r in o)a[o[r]]=r
return String(e).replace(new RegExp(s+"/([a-zA-Z0-9]+)\\.\\w+","g"),function(e,r){return a[r]||e})}},{}],56:[function(e,r,a){"use strict"
var t=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array]
if(!Uint8Array.prototype.slice)t.forEach(function(n){Object.defineProperty(n.prototype,"slice",{value:function value(e,r){if(void 0===r)r=this.length
if(r<0)r=this.length-r
if((e=e||0)>=this.length)e=this.length-1
if(r>this.length)r=this.length
if(r<e)r=e
var a=r-e
var t=new n(a)
for(var i=0;i<a;++i)t[i]=this[e+i]
return t}})})
function cmpDefault(e,r){return e-r}var i={join:function join(e){return Array.prototype.join.call(this,e)},fill:function fill(e,r,a){if(void 0===a)a=this.length
for(var t=r||0;t<a;++t)this[t]=e
return this},sort:function sort(e){Array.prototype.sort.call(this,e||cmpDefault)}}
var n=function _loop(r){if(!Uint8Array.prototype[r])t.forEach(function(e){Object.defineProperty(e.prototype,r,{value:i[r]})})}
for(var o in i)n(o)
if(!String.prototype.endsWith){Object.defineProperty(String.prototype,"endsWith",{value:function value(e){return this.slice(-e.length)===e}})
Object.defineProperty(String.prototype,"startsWith",{value:function value(e){return this.slice(0,e.length)===e}})}if(!String.prototype.includes)Object.defineProperty(String.prototype,"includes",{value:function value(e,r){return-1!==this.indexOf(e,r)},configurable:true})
if(!Array.prototype.includes)Object.defineProperty(Array.prototype,"includes",{value:function value(e,r){for(var a=r=void 0===r?0:r<0?this.length+r:r;a<this.length;++a)if(this[a]===e)return true
return false}})
if(!Object.values)Object.values=function values(r){return Object.keys(r).map(function(e){return r[e]})}
if(!Object.entries)Object.entries=function entries(e){var r=Object.keys(e)
var a=new Array(r.length)
for(var t=r.length-1;t>=0;--t)a[t]=[r[t],e[r[t]]]
return a}
if(!Object.assign)Object.assign=function assign(e,r){for(var a=1;a<arguments.length;++a){var t=arguments[a]
for(var i in t)e[i]=t[i]}return e}
if(!Math.sign)Math.sign=function sign(e){return e<0?-1:e>0?1:0}
if("undefined"!==typeof window){if(!window.Intl)window.Intl={}
if(!window.Intl.NumberFormat){window.Intl.NumberFormat=function(){}
window.Intl.NumberFormat.prototype.format=function(e){return String(e)}}if(!window.Intl.DateTimeFormat){window.Intl.DateTimeFormat=function(){}
window.Intl.DateTimeFormat.prototype.format=function(e){return String(e)}}}},{}],57:[function(e,r,a){"use strict"
a.qFromAxisAngle=qFromAxisAngle
a.qFromYPR=qFromYPR
a.qInvert=qInvert
a.qLerp=qLerp
a.qMult=qMult
a.qRotateX=qRotateX
a.qRotateY=qRotateY
a.qRotateZ=qRotateZ
a.qSlerp=qSlerp
a.qTransformVec3=qTransformVec3
a.qiNegW=qiNegW
a.qiNormalize=qiNormalize
a.quat=quat
a.unit_quat=void 0
var t=e("../common/vmath.js"),i=t.rovec4,n=t.vec4
var E=Math.acos,d=Math.cos,g=Math.sin,o=Math.sqrt
var m=1e-6
a.unit_quat=i(0,0,0,-1)
function quat(){return n(0,0,0,-1)}a.createQuat=quat
function qiNegW(e){if(e[3]>0){e[0]*=-1
e[1]*=-1
e[2]*=-1
e[3]*=-1}}function qiNormalize(e){var r=o(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]+e[3]*e[3])
if(0!==r){var a=1/r
e[0]*=a
e[1]*=a
e[2]*=a
e[3]*=a}qiNegW(e)}function qFromAxisAngle(e,r,a){var t=g(a*=.5)
e[0]=t*r[0]
e[1]=t*r[1]
e[2]=t*r[2]
e[3]=d(a)
qiNegW(e)
return e}function qFromYPR(e,r,a,t){var i=g(.5*a)
var n=d(.5*a)
var o=g(.5*r)
var s=d(.5*r)
var v=g(.5*t)
var l=d(.5*t)
var f=n*s
var u=i*o
var c=i*s
var _=n*o
e[0]=c*l-_*v
e[1]=u*l+f*v
e[2]=_*l+c*v
e[3]=f*l-u*v
qiNormalize(e)
return e}function qRotateX(e,r,a){var t=r[0]
var i=r[1]
var n=r[2]
var o=r[3]
var s=g(a*=.5)
var v=d(a)
e[0]=t*v+o*s
e[1]=i*v+n*s
e[2]=n*v-i*s
e[3]=o*v-t*s
return e}function qRotateY(e,r,a){var t=r[0]
var i=r[1]
var n=r[2]
var o=r[3]
var s=g(a*=.5)
var v=d(a)
e[0]=t*v-n*s
e[1]=i*v+o*s
e[2]=n*v+t*s
e[3]=o*v-i*s
return e}function qRotateZ(e,r,a){var t=r[0]
var i=r[1]
var n=r[2]
var o=r[3]
var s=g(a*=.5)
var v=d(a)
e[0]=t*v+i*s
e[1]=i*v-t*s
e[2]=n*v+o*s
e[3]=o*v-n*s
return e}function qSlerp(e,r,a,t){var i=a[0]
var n=a[1]
var o=a[2]
var s=a[3]
var v=t[0]
var l=t[1]
var f=t[2]
var u=t[3]
var c
var _
var d=i*v+n*l+o*f+s*u
if(d<0){d=-d
v=-v
l=-l
f=-f
u=-u}if(1-d>m){var h=E(d)
var p=g(h)
c=g((1-r)*h)/p
_=g(r*h)/p}else{c=1-r
_=r}e[0]=c*i+_*v
e[1]=c*n+_*l
e[2]=c*o+_*f
e[3]=c*s+_*u
return e}function qTransformVec3(e,r,a){var t=a[0]
var i=a[1]
var n=a[2]
var o=a[3]
var s=r[0]
var v=r[1]
var l=r[2]
var f=i*l-n*v
var u=n*s-t*l
var c=t*v-i*s
var _=i*c-n*u
var d=n*f-t*c
var h=t*u-i*f
var p=2*o
u*=p
c*=p
d*=2
h*=2
e[0]=s+(f*=p)+(_*=2)
e[1]=v+u+d
e[2]=l+c+h
return e}function qMult(e,r,a){var t=r[0]
var i=r[1]
var n=r[2]
var o=r[3]
var s=a[0]
var v=a[1]
var l=a[2]
var f=a[3]
e[0]=t*f+o*s+i*l-n*v
e[1]=i*f+o*v+n*s-t*l
e[2]=n*f+o*l+t*v-i*s
e[3]=o*f-t*s-i*v-n*l
return e}function qInvert(e,r){var a=r[0]
var t=r[1]
var i=r[2]
var n=r[3]
var o=a*a+t*t+i*i+n*n
var s=o?1/o:0
e[0]=-a*s
e[1]=-t*s
e[2]=-i*s
e[3]=n*s
return e}function qLerp(e,r,a,t){qiNormalize(a)
qiNormalize(t)
var i=(a[0]*t[0]+a[1]*t[1]+a[2]*t[2]+a[3]*t[3]<0?-1:1)*(1-r)
e[0]=a[0]*i+t[0]*r
e[1]=a[1]*i+t[1]*r
e[2]=a[2]*i+t[2]*r
e[3]=a[3]*i+t[3]*r
qiNormalize(e)
return e}},{"../common/vmath.js":68}],58:[function(e,r,a){"use strict"
a.webFSAPI=webFSAPI
a.webFSApplyReload=webFSApplyReload
a.webFSExists=webFSExists
a.webFSGetData=webFSGetData
a.webFSGetFile=webFSGetFile
a.webFSGetFileNames=webFSGetFileNames
a.webFSOnReady=webFSOnReady
a.webFSReportUnused=webFSReportUnused
a.webFSSetToWorkerCB=webFSSetToWorkerCB
a.webFSStartup=webFSStartup
var s=e("assert")
var t=e("../common/util")
var i=t.callEach
var n=t.clone
var v=t.deepEqual
var o=e("./filewatch")
var l=o.filewatchOn
var f=o.filewatchTriggerChange
var u
var c={}
var _={}
var d=false
var h=[]
function webFSOnReady(e){if(u)e()
else h.push(e)}function decode(e){var r=e[0]
var a=e[1]
var t=new Uint8Array(r)
var i=0
var n=0
while(i<r){var o=a.charCodeAt(n++)
if(126===o)o=0
else if(27===o)o=a.charCodeAt(n++)
t[i++]=o}s.equal(n,a.length)
s.equal(i,r)
return t}function webFSGetFileNames(e){s(u)
var r=[]
for(var a in u)if(a.startsWith(e))r.push(a)
return r}function webFSGetFile(e,r){s(u)
var a=c[e]
if(a)return a
_[e]=true
var t=u[e]
s(t,"Error loading file: "+e)
if("jsobj"===r){s(!Array.isArray(t)||!(2===t.length&&"number"===typeof t[0]&&"string"===typeof t[1]))
a=d?n(t):t}else{s(Array.isArray(t))
if("text"===r)a=t[1]
else a=decode(t)}return c[e]=a}function webFSExists(e){s(u)
return Boolean(u[e])}function webFSReportUnused(e){e=e||/\.(fp|vp)$/
var r=0
for(var a in u)if(!_[a]&&!a.match(e)){console.warn("WebFS file bundled but unreferenced: "+a)
r+=u[a][0]}if(r)console.warn("WebFS wasting "+r+" bytes")}var p
function webFSSetToWorkerCB(e){p=e}function webFSGetData(){return u}function webFSApplyReload(e){var r=u
u=e
if(p)p(u)
c={}
_={}
for(var a in u){var t=r[a]
var i=u[a]
if(Array.isArray(t)){for(var n=0;n<i.length;++n)if(!t||i[n]!==t[n]){f(a)
break}}else if(!v(t,i))f(a)}for(var o in r)if(!u[o])f(o)}var E
function webFSReload(){d=true
window.glov_webfs=null
var e=document.createElement("script")
e.src=E+"fsdata.js?rl="+Date.now()
e.onload=function(){if(window.glov_webfs)webFSApplyReload(window.glov_webfs)}
document.head.appendChild(e)}function webFSStartup(e,r){u=e||{}
if(r){E=r
l("fsdata.js",webFSReload)}if(p)p(u)
i(h,h=null)}function webFSAPI(){return{getFileNames:webFSGetFileNames,getFile:webFSGetFile,filewatchOn:l}}},{"../common/util":66,"./filewatch":53,assert:void 0}],59:[function(e,r,a){"use strict"
a.addHandler=addHandler
a.debugmsg=debugmsg
a.endWork=endWork
a.sendmsg=sendmsg
a.startWork=startWork
e("./polyfill.js")
if(!self.profilerStart)self.profilerStart=self.profilerStop=self.profilerStopStart=function(){}
var t=e("assert")
var i=e("./webfs")
var n=i.webFSApplyReload
var o=i.webFSGetData
var s=i.webFSStartup
function sendmsg(e,r,a){postMessage({id:e,data:r},a)}function debugmsg(e,r){sendmsg("debugmsg",{msg:e,clear:r})}function consoleLogForward(){for(var e=arguments.length,r=new Array(e),a=0;a<e;a++)r[a]=arguments[a]
sendmsg("log",r.join(" "))}if(!self.console)self.console={log:consoleLogForward,info:consoleLogForward,warn:consoleLogForward,error:consoleLogForward}
self.addEventListener("error",function(e){if(e.error){sendmsg("error",{message:e.error.message,stack:e.error.stack})
e.preventDefault()}})
var v={}
function addHandler(e,r){t(!v[e])
v[e]=r}var l=0
var f=0
var u=[]
var c=Date.now()
var _=false
function reportTiming(e){if(e-c>100){var r=l+f
t(r<=e-c+10)
sendmsg("timing",{time_work:l,time_idle:f,elapsed:r,batches:u})
c=e
f=l=0
u.length=0}}var d=c
var h=0
function startWork(){var e=Date.now()
var r=e-d
if(_)u.push(r)
f+=r
h=e}function endWork(){var e=Date.now()
var r=(d=e)-h
l+=r
if(_){u.push(r)
reportTiming(e)}}function isMyWorkerMessage(e){return Boolean(e instanceof Object&&e.id)}self.onmessage=function(e){startWork()
var r=e.data
if(isMyWorkerMessage(r)){var a=v[r.id]
t(a,r.id)
try{a(r.data)}catch(e){sendmsg("error",{message:e.message||String(e),stack:e.stack})}}else console.log("worker (worker thread) unhandled message",r)
endWork()}
addHandler("busy",function(e){var r=Date.now()
while(Date.now()-r<e);sendmsg("busy_done",null)})
addHandler("timing_enable",function(e){_=e})
addHandler("webfs_data",function(e){if(o())n(e)
else s(e)})
addHandler("assert_now",function(){t(false)})
addHandler("assert_later",function(){setTimeout(function assertLater(){t(false)},100)})
addHandler("crash_now",function(){null.foo.bar++})
addHandler("crash_later",function(){setTimeout(function crashLater(){null.foo.bar++},100)})
addHandler("reject_now",function(){new Promise(function(e,r){r(new Error("client_worker_reject_now"))})})
sendmsg("log","WebWorker communication initialized")},{"./polyfill.js":56,"./webfs":58,assert:void 0}],60:[function(e,r,a){(function(n){(function(){"use strict"
var i=Math.floor
var s="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("")
var v="="
function encode(e,r,a){var t=e.u8
var i=""
var n
var o
for(n=0;n<a-2;n+=3){i+=s[t[o=r+n]>>2]
i+=s[((3&t[o])<<4)+(t[o+1]>>4)]
i+=s[((15&t[o+1])<<2)+(t[o+2]>>6)]
i+=s[63&t[o+2]]}if(a%3){i+=s[t[o=r+(n=a-a%3)]>>2]
if(a%3===2){i+=s[((3&t[o])<<4)+(t[o+1]>>4)]
i+=s[(15&t[o+1])<<2]
i+=v}else{i+=s[(3&t[o])<<4]
i+=v+v}}return i}function decodeNativeBrowser(e,r){var a=window.atob(e)
var t=a.length
var i=r(t)
var n=i.u8
for(var o=0;o<t;++o)n[o]=a.charCodeAt(o)
i.decode_size=t
return i}function encodeNativeNode(e,r,a){return n.from(e.buffer).toString("base64",r,r+a)}function decodeNativeNode(e,r){var a=r(3*(e.length>>2)+i(e.length%4/1.5))
var t=n.from(a.buffer)
a.decode_size=t.write(e,"base64")
return a}var e="undefined"!==typeof window
a.base64Decode=e?decodeNativeBrowser:decodeNativeNode
a.base64Encode=e?encode:encodeNativeNode
a.base64CharTable=s}).call(this)}).call(this,e("buffer").Buffer)},{buffer:void 0}],61:[function(e,r,a){"use strict"
a.dataError=dataError
a.dataErrorEx=dataErrorEx
a.dataErrorOnError=dataErrorOnError
a.dataErrorQueueClear=dataErrorQueueClear
a.dataErrorQueueEnable=dataErrorQueueEnable
a.dataErrorQueueGet=dataErrorQueueGet
var t=e("assert")
var i=null
var n=false
var o=[]
var s=Object.create(null)
function dataErrorEx(e){if(!n)return
if(e.per_frame){if(s[e.msg])return
s[e.msg]=true}if(i)i(e)
o.push(e)
if(o.length>25){var r=o.splice(0,1)[0]
if(r.per_frame)delete s[r.msg]}}function dataError(e){dataErrorEx({msg:e})}function dataErrorQueueEnable(e){n=e}function dataErrorOnError(e){t(!i)
i=e}function dataErrorQueueGet(){return o}function dataErrorQueueClear(){o=[]
s=Object.create(null)}},{assert:void 0}],62:[function(e,r,a){"use strict"
a.EntityUpdateCmd=a.EntityFieldSub=a.EntityFieldSpecial=a.EntityFieldEncoding=a.EntityBaseCommon=a.EALF_HAS_PREDICATE=a.EALF_HAS_PAYLOAD=a.EALF_HAS_ENT_ID=a.EALF_HAS_ASSIGNMENTS=void 0
a.entityCommonRegisterFieldEncoding=entityCommonRegisterFieldEncoding
a.entity_field_encoders=a.entity_field_decoders=void 0
var t
var o=a.entity_field_encoders={}
var s=a.entity_field_decoders={}
var v=e("assert")
a.EALF_HAS_PREDICATE=1
a.EALF_HAS_ENT_ID=2
a.EALF_HAS_PAYLOAD=4
a.EALF_HAS_ASSIGNMENTS=8
var i=a.EntityFieldEncoding={JSON:1,Int:2,Float:3,AnsiString:4,U8:5,U32:6,String:7,Boolean:8,Vec2:9,Vec3:10,U8Vec3:11,IVec3:12,Custom0:127}
a.EntityFieldSub={None:0,Array:1,Record:2}
a.EntityFieldSpecial={Terminate:0,Default:1,MAX:2}
a.EntityUpdateCmd=function(e){e[e["Terminate"]=0]="Terminate"
e[e["Full"]=1]="Full"
e[e["Diff"]=2]="Diff"
e[e["Delete"]=3]="Delete"
e[e["Event"]=4]="Event"
e[e["Schema"]=5]="Schema"
e[e["IsInitialList"]=6]="IsInitialList"
return e}({})
a.EntityBaseCommon=function(){function EntityBaseCommon(e){this.id=void 0
this.data=void 0
this.entity_manager=void 0
this.data=e}EntityBaseCommon.prototype.getData=function getData(e){v(0)
return}
return EntityBaseCommon}()
function entityCommonRegisterFieldEncoding(e){for(var r in e){var a=Number(r)
var t=e[a]
var i=t.encoder
var n=t.decoder
v(!o[a])
o[a]=i
s[a]=n}}entityCommonRegisterFieldEncoding(((t={})[i.JSON]={encoder:function encJSON(e,r,a){r.writeJSON(a)},decoder:function decJSON(e,r){return e.readJSON()}},t[i.Int]={encoder:function encInt(e,r,a){r.writeInt(a)},decoder:function decInt(e,r){return e.readInt()}},t[i.Float]={encoder:function encFloat(e,r,a){r.writeFloat(a)},decoder:function decFloat(e,r){return e.readFloat()}},t[i.AnsiString]={encoder:function encAnsiString(e,r,a){r.writeAnsiString(a)},decoder:function decAnsiString(e,r){return e.readAnsiString()}},t[i.U8]={encoder:function encU8(e,r,a){r.writeU8(a)},decoder:function decU8(e,r){return e.readU8()}},t[i.U32]={encoder:function encU32(e,r,a){r.writeU32(a)},decoder:function decU32(e,r){return e.readU32()}},t[i.String]={encoder:function encString(e,r,a){r.writeString(a)},decoder:function decString(e,r){return e.readString()}},t[i.Boolean]={encoder:function encBool(e,r,a){r.writeBool(a)},decoder:function decBool(e,r){return e.readBool()}},t[i.Vec2]={encoder:function encVec2(e,r,a){var t=a
r.writeFloat(t[0])
r.writeFloat(t[1])},decoder:function decVec2(e,r){var a=r||[]
a[0]=e.readFloat()
a[1]=e.readFloat()
return a}},t[i.Vec3]={encoder:function encVec3(e,r,a){var t=a
r.writeFloat(t[0])
r.writeFloat(t[1])
r.writeFloat(t[2])},decoder:function decVec3(e,r){var a=r||[]
a[0]=e.readFloat()
a[1]=e.readFloat()
a[2]=e.readFloat()
return a}},t[i.U8Vec3]={encoder:function encU8Vec3(e,r,a){var t=a
r.writeU8(t[0])
r.writeU8(t[1])
r.writeU8(t[2])},decoder:function decU8Vec3(e,r){var a=r||[]
a[0]=e.readU8()
a[1]=e.readU8()
a[2]=e.readU8()
return a}},t[i.IVec3]={encoder:function encIVec3(e,r,a){var t=a
r.writeInt(t[0])
r.writeInt(t[1])
r.writeInt(t[2])},decoder:function decIVec3(e,r){var a=r||[]
a[0]=e.readInt()
a[1]=e.readInt()
a[2]=e.readInt()
return a}},t))},{assert:void 0}],63:[function(w,e,N){(function(y){(function(){"use strict"
N.MAX_JS_INT64=N.MAX_JS_INT53=void 0
N.packetBufPoolAlloc=packetBufPoolAlloc
N.packetBufPoolFree=packetBufPoolFree
N.packetDefaultFlags=packetDefaultFlags
N.packetEnableDebug=packetEnableDebug
N.packetReadIntFromBuffer=packetReadIntFromBuffer
N.packetSizeAnsiString=packetSizeAnsiString
N.packetSizeInt=packetSizeInt
var i=N.PACKET_DEBUG=1
var e=N.PACKET_RESERVED1=2
var r=N.PACKET_RESERVED2=4
var v=i|e|r
var o=256
var n=N.MAX_JS_INT64=0xfffffffffffff800
N.MAX_JS_INT53=9007199254740992
var l=w("assert")
var a=w("./base64")
var s=a.base64Decode
var t=a.base64Encode
var f=w("./util")
var u=f.deprecate
var c=f.isInteger
var _=f.log2
var d=Math.max
u(N,"default_flags")
var h=[void 0,null,0,false,"",NaN]
var p=1024
var E="PKTERR_UNDERRUN"
var g=5e3
var m=5e3
var T=[0,10,10,20,20,20,20,20,20,20,5e3,20,20,20,20,20,20,10,10]
var A=[]
var S=[]
var I=T.map(function(){return[]})
function allocDataView(e){var r=_(e)
l(r)
if(r>=I.length)r=0
if(r){e=1<<r
if(I[r].length)return I[r].pop()}var a=new Uint8Array(e)
var t=new DataView(a.buffer)
t.u8=a
if(r)t.packet_pool_idx=r
return t}function wrapU8AsDataView(e){var r=new DataView(e.buffer,e.byteOffset,e.byteLength)
r.u8=e
return r}function utf8ByteLength(e){var r=e.length
var a=r
for(var t=0;t<r;++t){var i=e.charCodeAt(t)
if(i>127){++a
if(i>2047){++a
if(i>65535){++a
if(i>2097151){++a
if(i>67108863)++a}}}}}return a}function utf8WriteChar(e,r,a){if(a>1114111)a=65535
if(a<=127)e.u8[r++]=a
else if(a<=2047){e.u8[r++]=a>>6|192
e.u8[r++]=63&a|128}else if(a<=65535){e.u8[r++]=a>>12|224
e.u8[r++]=a>>6&63|128
e.u8[r++]=63&a|128}else if(a<=1114111){e.u8[r++]=a>>18|240
e.u8[r++]=a>>12&63|128
e.u8[r++]=a>>6&63|128
e.u8[r++]=63&a|128}else l(false)
return r}function poolBuf(e){l(e)
l(e.u8)
var r=e.packet_pool_idx
if(r){var a=I[r]
if(a.length<T[r])a.push(e)}}function packetBufPoolAlloc(e){return allocDataView(e)}function packetBufPoolFree(e){poolBuf(e)}var R=0
function packetDefaultFlags(){return R}function packetEnableDebug(e){if(e)R|=i}function Packet(e,r,a){this.reinit(e,r,a)}Packet.prototype.reinit=function(e,r,a){this.flags=e||0
this.has_flags=false
this.buf=null
this.buf_len=0
this.buf_offs=0
this.bufs=null
this.bsizes=null
this.readable=false
this.ref_count=1
this.pak_debug=a
if(r){this.fit(r,true)
this.buf_len=r}}
Packet.prototype.getRefCount=function(){return this.ref_count}
Packet.prototype.ref=function(){l(this.ref_count);++this.ref_count}
Packet.prototype.pool=function(){l(this.ref_count)
if(--this.ref_count)return
if(this.flags&o);else{if(this.buf)poolBuf(this.buf)
if(this.bufs)for(var e=0;e<this.bufs.length;++e)poolBuf(this.bufs[e])}if(A.length<g)A.push(this)
if(this.pak_debug)this.pak_debug.poolDebug()}
Packet.prototype.totalSize=function(){var e=0
if(this.readable)return this.buf_len
if(this.bsizes)for(var r=0;r<this.bsizes.length;++r)e+=this.bsizes[r]
return e+this.buf_offs}
Packet.prototype.setReadable=function(){l(this.buf)
l(!this.bufs)
l(!this.readable)
this.readable=true}
Packet.prototype.makeReadable=function(){l(this.buf)
l(!this.readable)
var e=this.totalSize()
this.readable=true
if(!this.bufs){this.buf_len=e
this.buf_offs=0
return}var r=allocDataView(e)
var a=r.u8
var t=0
for(var i=0;i<this.bufs.length;++i){var n=this.bsizes[i]
var o=this.bufs[i]
if(t+o.u8.length>e){l.equal(o.byteOffset,0)
a.set(new Uint8Array(o.buffer,0,n),t)}else a.set(o.u8,t)
t+=n
poolBuf(o)}l.equal(this.buf.byteOffset,0)
a.set(new Uint8Array(this.buf.buffer,this.buf.byteOffset,this.buf_offs),t)
poolBuf(this.buf)
l.equal(t+this.buf_offs,e)
this.bufs=this.bsizes=null
this.buf=r
this.buf_offs=0
this.buf_len=e}
Packet.prototype.flush=function(){var e=this.buf,r=this.buf_offs
if(!this.bufs){this.bufs=[e]
this.bsizes=[r]}else{this.bufs.push(e)
this.bsizes.push(r)}this.buf=null
this.buf_len=0
this.buf_offs=0}
Packet.prototype.fit=function(e,r){var a=this.buf,t=this.buf_len,i=this.buf_offs
var n=i+e
if(n<=t){if(!r)this.buf_offs=n
return i}l(!this.readable)
if(a)this.flush()
this.buf_len=t=d(p,e)
this.buf=allocDataView(t)
this.buf_offs=r?0:e
return 0}
Packet.prototype.advance=function(e){var r=this.buf_offs
var a=r+e
if((this.buf_offs=a)>this.buf_len)throw new Error(E)
if(a===this.buf_len)this.pool()
return r}
Packet.prototype.ended=function(){return this.buf_offs===this.buf_len}
Packet.prototype.writeU8=function(e){l(e>=0&&e<256)
var r=this.fit(1)
this.buf.u8[r]=e}
Packet.prototype.readU8=function(){return this.buf.u8[this.advance(1)]}
function packetSizeInt(e){l(c(e))
var r=e<0?1:0
if(r)e=-e
if(e<248){if(r)return 2
return 1}else if(e<65536)return 3
else if(e<4294967296)return 5
else return 9}Packet.prototype.writeInt=function(e){l(c(e))
var r=this.fit(9,true)
var a=this.buf
var t=e<0?1:0
if(t)e=-e
if(e<248){if(t)a.u8[r++]=255
a.u8[r++]=e}else if(e<65536){a.u8[r++]=248+t
a.setUint16(r,e,true)
r+=2}else if(e<4294967296){a.u8[r++]=250+t
a.setUint32(r,e,true)
r+=4}else{l(e<=n)
a.u8[r++]=252+t
var i=e>>>0
a.setUint32(r,i,true)
a.setUint32(r+=4,(e-i)/4294967296,true)
r+=4}this.buf_offs=r}
Packet.prototype.zeroInt=function(){var e=this.buf.u8[this.buf_offs]
if(e<248){this.buf.u8[this.buf_offs++]=0
return}this.buf_offs++
var r
switch(e){case 253:case 252:r=8
break
case 251:case 250:r=4
break
case 249:case 248:r=2
break
case 255:r=1
break
default:throw new Error("PKTERR_PACKED_INT")}while(r){--r
this.buf.u8[this.buf_offs++]=0}}
function packetReadIntFromBuffer(e,r,a){if(a-r<1)return null
var t=e[r++]
if(t<248)return{v:t,offs:r}
var i=1
switch(t){case 249:i=-1
case 248:if(a-r<2)return null
return{v:i*e.readUInt16LE(r),offs:r+=2}
case 251:i=-1
case 250:if(a-r<4)return null
return{v:i*e.readUInt32LE(r),offs:r+=4}
case 253:i=-1
case 252:if(a-r<8)return null
var n=e.readUInt32LE(r)
return{v:i*(4294967296*e.readUInt32LE(r+=4)+n),offs:r+=4}
case 255:if(a-r<1)return null
return{v:-e[r++],offs:r}
default:throw new Error("PKTERR_PACKED_INT")}}Packet.prototype.readInt=function(){var e=this.buf.u8[this.advance(1)]
if(e<248)return e
var r=1
switch(e){case 249:r=-1
case 248:return r*this.buf.getUint16(this.advance(2),true)
case 251:r=-1
case 250:return r*this.buf.getUint32(this.advance(4),true)
case 253:r=-1
case 252:var a=this.buf.getUint32(this.advance(4),true)
return r*(4294967296*this.buf.getUint32(this.advance(4),true)+a)
case 255:return-this.buf.u8[this.advance(1)]
default:throw new Error("PKTERR_PACKED_INT")}}
Packet.prototype.writeFloat=function(e){l.equal(typeof e,"number")
if(!e){this.buf.u8[this.fit(1)]=0
return}var r=this.fit(5,true)
this.buf.setFloat32(r,e,true)
if(this.buf.u8[r]<=1){this.buf.u8[r++]=1
this.buf.setFloat32(r,e,true)}this.buf_offs=r+4}
Packet.prototype.readFloat=function(){var e=this.advance(1)
var r=this.buf.u8[e]
if(!r)return 0
if(1===r)return this.buf.getFloat32(this.advance(4),true)
this.advance(3)
return this.buf.getFloat32(e,true)}
Packet.prototype.writeU32=function(e){l.equal(typeof e,"number")
this.buf.setUint32(this.fit(4),e,true)}
Packet.prototype.readU32=function(){return this.buf.getUint32(this.advance(4),true)}
Packet.prototype.writeString=function(e){l.equal(typeof e,"string")
var r=utf8ByteLength(e)
this.writeInt(r)
if(!r)return
var a=this.fit(r)
var t=this.buf
for(var i=0;i<e.length;++i){var n=e.charCodeAt(i)
if(n<=127)t.u8[a++]=n
else a=utf8WriteChar(t,a,n)}}
Packet.prototype.utf8ReadChar=function(e){var r=this.buf
if(e>=192&&e<224)return(31&e)<<6|63&r.u8[this.buf_offs++]
else if(e>=224&&e<240)return(15&e)<<12|(63&r.u8[this.buf_offs++])<<6|63&r.u8[this.buf_offs++]
else if(e>=240&&e<248)return(15&e)<<18|(63&r.u8[this.buf_offs++])<<12|(63&r.u8[this.buf_offs++])<<6|63&r.u8[this.buf_offs++]
else return 65533}
var O=[]
Packet.prototype.readString=function(){var e=this.readInt()
if(!e)return""
if(this.buf_offs+e>this.buf_len)throw new Error(E)
var r=this.buf
var a=this.buf_offs+e
var t
if(e>8192){t=""
while(this.buf_offs<a){var i=r.u8[this.buf_offs++]
if(i>127)i=this.utf8ReadChar(i)
t+=String.fromCharCode(i)}}else{O.length=e
var n=0
while(this.buf_offs<a){var o=r.u8[this.buf_offs++]
if(o>127)o=this.utf8ReadChar(o)
O[n++]=o}if(O.length!==n)O.length=n
t=String.fromCharCode.apply(void 0,O)}if(this.buf_offs===this.buf_len)this.pool()
return t}
Packet.prototype.writeAnsiString=function(e){l.equal(typeof e,"string")
var r=e.length
this.writeInt(r)
var a=this.fit(r)
var t=this.buf
for(var i=0;i<r;++i)t.u8[a++]=e.charCodeAt(i)}
Packet.prototype.readAnsiString=function(){var e=this.readInt()
if(!e)return""
var r=this.advance(e)
var a=this.buf
O.length=e
for(var t=0;t<e;++t)O[t]=a.u8[r++]
return String.fromCharCode.apply(void 0,O)}
function packetSizeAnsiString(e){return packetSizeInt(e.length)+e.length}Packet.prototype.writeJSON=function(e){if(!e){var r=h.indexOf(e)
l(-1!==r)
this.writeU8(r+1)
return}this.writeU8(0)
this.writeString(JSON.stringify(e))}
Packet.prototype.readJSON=function(){var e=this.readU8()
if(e){if(e-1>=h.length)throw new Error("PKTERR_JSON_HEADER")
return h[e-1]}var r=this.readString()
return JSON.parse(r)}
Packet.prototype.writeBuffer=function(e){this.writeInt(e.length)
if(e.length){var r=this.fit(e.length)
this.buf.u8.set(e,r)}}
var D=new Uint8Array(0)
Packet.prototype.readBuffer=function(e){var r=this.readInt()
if(!r)return D
var a=this.advance(r)
if(e)return this.buf.u8.slice(a,a+r)
else{var t=this.buf
return new Uint8Array(t.buffer,t.byteOffset+a,r)}}
Packet.prototype.appendBuffer=function(e){if(e.length){var r=this.fit(e.length)
this.buf.u8.set(e,r)}}
Packet.prototype.writeBool=function(e){this.writeU8(e?1:0)}
Packet.prototype.readBool=function(){return Boolean(this.readU8())}
Packet.prototype.append=function(e){l.equal(this.flags&v,e.flags&v)
if(e.bufs)for(var r=0;r<e.bufs.length;++r){var a=e.bufs[r]
var t=e.bsizes[r]
var i=this.fit(t)
if(t!==a.byteLength)this.buf.u8.set(new Uint8Array(a.buffer,a.byteOffset,t),i)
else this.buf.u8.set(a.u8,i)}if(e.buf){var n=e.buf
var o=e.readable?e.buf_len:e.buf_offs
var s=this.fit(o)
if(o!==n.byteLength)this.buf.u8.set(new Uint8Array(n.buffer,n.byteOffset,o),s)
else this.buf.u8.set(n.u8,s)}}
Packet.prototype.appendRemaining=function(e){l.equal(this.flags&v,e.flags&v)
l(e.readable)
l(!e.bufs)
l(e.buf)
l(e.buf_offs<=e.buf_len)
var r=e.buf_len-e.buf_offs
if(r){var a=this.fit(r)
this.buf.u8.set(new Uint8Array(e.buf.buffer,e.buf.byteOffset+e.buf_offs,r),a)}e.pool()}
Packet.prototype.toJSON=function(){var e={f:this.flags}
if(this.bufs){e.b=[]
for(var r=0;r<this.bufs.length;++r)e.b.push(t(this.bufs[r],0,this.bsizes[r]))}if(this.buf)if(this.readable)e.d=t(this.buf,0,this.buf_len)
else e.d=t(this.buf,0,this.buf_offs)
return e}
Packet.prototype.setBuffer=function(e,r){l(!this.buf)
l(!this.bufs)
l(this.flags&o)
l(e instanceof Uint8Array)
this.buf=wrapU8AsDataView(e)
this.buf_len=r
this.readable=true}
Packet.prototype.getBuffer=function(){l(this.buf)
l(!this.bufs)
return this.buf.u8}
Packet.prototype.getBufferLen=function(){l(this.buf)
l(!this.bufs)
return this.readable?this.buf_len:this.buf_offs}
Packet.prototype.getOffset=function(){if(this.readable)return this.buf_offs
return this.totalSize()}
Packet.prototype.seek=function(e){l(this.readable)
l(e>=0&&e<=this.buf_len)
this.buf_offs=e}
Packet.prototype.writeFlags=function(){l(!this.has_flags)
l.equal(this.buf_offs,0)
this.writeU8(this.flags)
this.has_flags=true}
Packet.prototype.updateFlags=function(e){l(this.has_flags)
l(!(e&v))
this.flags=this.flags&v|e;(this.bufs?this.bufs[0]:this.buf).u8[0]=this.flags}
Packet.prototype.readFlags=function(){var e=this.readU8()
l.equal(e,255&this.flags)
this.has_flags=true
return this.flags}
Packet.prototype.getFlags=function(){return this.flags}
Packet.prototype.getInternalFlags=function(){return this.flags&v}
Packet.prototype.contents=function(){return"pak("+this.totalSize()+"b)"}
function PacketDebug(e,r){this.reinit(e,r)}PacketDebug.prototype.reinit=function(e,r){var a=this
this.in_pool=false
if(A.length){this.pak=A.pop()
this.pak.reinit(e,r,this)}else this.pak=new Packet(e,r,this)
this.warned=false
this.pool_timer=setTimeout(function(){console.warn("Packet not pooled after 5s: "+a.contents())
a.warned=true},m)}
PacketDebug.prototype.poolDebug=function(){if(this.warned)console.warn("Packet pooled after timeout")
else clearTimeout(this.pool_timer)
l(!this.in_pool)
this.in_pool=true
if(S.length<g)S.push(this)}
var L=[null,"U8","U32","Int","Float","String","AnsiString","JSON","Bool","Buffer"]
L.forEach(function(a,t){if(!a)return
var e="write"+a
var r="read"+a
var i=Packet.prototype[e]
var n=Packet.prototype[r]
PacketDebug.prototype[e]=function(e){this.pak.writeU8(t)
i.call(this.pak,e)}
PacketDebug.prototype[r]=function(e){var r=this.pak.readU8()
if(r!==t)l(false,"PacketDebug error: Expected "+a+"("+t+"), found "+L[r]+"("+r+")")
return n.call(this.pak,e)}})
PacketDebug.prototype.zeroInt=function(){this.pak.writeU8(3)
this.pak.zeroInt()};["ended","getBuffer","getBufferLen","getFlags","getInternalFlags","getOffset","getRefCount","makeReadable","pool","readFlags","ref","seek","setBuffer","setReadable","toJSON","totalSize","updateFlags","writeFlags","appendBuffer"].forEach(function(e){var r=Packet.prototype[e]
PacketDebug.prototype[e]=function(){return r.apply(this.pak,arguments)}})
PacketDebug.prototype.append=function(e){l(e instanceof PacketDebug)
this.pak.append(e.pak)}
PacketDebug.prototype.appendRemaining=function(e){l(e instanceof PacketDebug)
this.pak.appendRemaining(e.pak)}
function format(e){switch(typeof e){case"object":if(e instanceof Uint8Array)return"u8<"+e.length+">"
return JSON.stringify(e)
default:return e}}PacketDebug.prototype.contents=function(){var e=this.pak
var r=e.getOffset()
var a=r
var t=["buf:"+e.buf_offs+"/"+e.buf_len]
if(e.bufs){e.makeReadable()
t.push("bufs")}else if(e.buf){if(e.readable)a=e.buf_len
e.buf_offs=0}else{t.push("empty")
a=-1}var i=e.ref_count
e.ref_count=2
try{if(!i)t.push("!ref_count=0!")
if(e.has_flags)t.push("flags:"+e.readU8())
while(e.buf_offs<a){var n=e.readU8()
var o=L[n]
if(!o){t.push("UnknownType:"+n)
break}var s=e["read"+o]()
t.push(o+":"+format(s))}}catch(e){t.push("Error dumping packet contents: "+e)}e.ref_count=i
e.buf_offs=r
return t.join(",")}
function packetCreate(e,r){if(void 0===e)e=R
var a=e&i?S:A
if(a.length){var t=a.pop()
t.reinit(e,r)
return t}if(e&i)return new PacketDebug(e,r)
return new Packet(e,r)}N.packetCreate=packetCreate
function packetFromBuffer(e,r,a){var t=e[0]
l.equal(typeof t,"number")
if(a){l(r)
l(e.buffer instanceof ArrayBuffer)
var i=packetCreate(t,r)
if(e.byteLength!==r)e=y.from(e.buffer,e.byteOffset,r)
i.getBuffer().set(e)
i.setReadable()
return i}else{l(e instanceof Uint8Array)
var n=packetCreate(t|o)
n.setBuffer(e,r||e.byteLength)
return n}}N.packetFromBuffer=packetFromBuffer
function packetFromJSON(e){var r=packetCreate(e.f)
var a=r.pak||r
function decode(e){return s(e,allocDataView)}if(e.b){a.bsizes=[]
a.bufs=[]
for(var t=0;t<e.b.length;++t){var i=decode(e.b[t])
a.bufs.push(i)
a.bsizes.push(i.decode_size)
delete i.decode_size}}if(e.d){a.buf=decode(e.d)
a.buf_len=a.buf.decode_size
delete a.buf.decode_size
a.buf_offs=0}return r}N.packetFromJSON=packetFromJSON
function isPacket(e){return e instanceof Packet||e instanceof PacketDebug}N.isPacket=isPacket}).call(this)}).call(this,w("buffer").Buffer)},{"./base64":60,"./util":66,assert:void 0,buffer:void 0}],64:[function(e,r,a){"use strict"
a.mashI53=mashI53
a.mashString=mashString
a.randCreate=randCreate
a.shuffleArray=shuffleArray
function mashString(e){var r=4022871197
for(var a=0;a<e.length;a++){var t=.02519603282416938*(r+=e.charCodeAt(a))
t-=r=t>>>0
r=(t*=r)>>>0
r+=4294967296*(t-=r)}return r>>>0}function mashI53(e){var r=4022871197
while(e){var a=e%256
e=(e-a)/256
var t=.02519603282416938*(r+=a)
t-=r=t>>>0
r=(t*=r)>>>0
r+=4294967296*(t-=r)}return 2.3283064365386963e-10*(r>>>0)}function Mash(){this.n=3228327880}Mash.prototype.mash=function(e){var r=this.n+e
var a=.02519603282416938*r
a-=r=a>>>0
r=(a*=r)>>>0
return 2.3283064365386963e-10*((this.n=r+=4294967296*(a-=r))>>>0)}
function Alea(e){this.reseed(e)}Alea.prototype.reseed=function(e){if(e>=4294967296)e=mashI53(e)
this.c=1
var r=new Mash
this.s0=.3014581324532628
this.s1=.2643220406025648
this.s2=.7516536582261324
this.s0-=r.mash(e)
if(this.s0<0)this.s0+=1
this.s1-=r.mash(e)
if(this.s1<0)this.s1+=1
this.s2-=r.mash(e)
if(this.s2<0)this.s2+=1}
Alea.prototype.step=function(){var e=2091639*this.s0+2.3283064365386963e-10*this.c
this.s0=this.s1
this.s1=this.s2
return this.s2=e-(this.c=0|e)}
Alea.prototype.uint32=function(){return 4294967296*this.step()}
Alea.prototype.fract53=function(){return this.step()+11102230246251565e-32*(2097152*this.step()|0)}
Alea.prototype.random=Alea.prototype.step
Alea.prototype.range=function(e){return this.step()*e|0}
Alea.prototype.floatBetween=function(e,r){return e+(r-e)*this.random()}
Alea.prototype.exportState=function(){return[this.s0,this.s1,this.s2,this.c]}
Alea.prototype.importState=function(e){this.s0=e[0]
this.s1=e[1]
this.s2=e[2]
this.c=e[3]}
function randCreate(e){return new Alea(e)}function shuffleArray(e,r){for(var a=r.length-1;a>=1;--a){var t=e.range(a+1)
var i=r[a]
r[a]=r[t]
r[t]=i}}},{}],65:[function(e,r,a){"use strict"
a.randFastCreate=randFastCreate
a.randSimpleSpatial=randSimpleSpatial
function step2(e){e=e>>>0||22329833666
e^=e<<13
e^=e>>>17
e^=e<<5
e^=e<<13
return((e^=e>>>17)^e<<5)>>>0}function RandSeed2(e){this.seed=step2(e)}RandSeed2.prototype.reseed=function(e){this.seed=step2(e)}
RandSeed2.prototype.step=function(){var e=this.seed
e^=e<<13
e^=e>>>17
return(this.seed=(e^=e<<5)>>>0)-1}
RandSeed2.prototype.uint32=RandSeed2.prototype.step
RandSeed2.prototype.range=function(e){return this.step()*e*2.3283064376e-10|0}
RandSeed2.prototype.random=function(){return 2.3283064376e-10*this.step()}
RandSeed2.prototype.floatBetween=function(e,r){return e+(r-e)*this.random()}
function randFastCreate(e){return new RandSeed2(e)}var i=134775813
var n=1103515245
function randSimpleSpatial(e,r,a,t){return(((r^(a+=10327*t))*i^e+r)*(n*r<<16^n*a-i)>>>0)/4294967295}},{}],66:[function(e,r,a){"use strict"
a.VALID_USER_ID_REGEX=a.EMAIL_REGEX=void 0
a.arrayToSet=arrayToSet
a.asyncDictionaryGet=asyncDictionaryGet
a.callEach=callEach
a.callbackify=callbackify
a.capitalize=capitalize
a.clamp=clamp
a.cleanStringSplit=cleanStringSplit
a.cleanupStringArray=cleanupStringArray
a.clone=clone
a.cloneShallow=cloneShallow
a.cmpNumericSmart=cmpNumericSmart
a.dateToFileTimestamp=dateToFileTimestamp
a.dateToSafeLocaleString=dateToSafeLocaleString
a.deepAdd=deepAdd
a.deepEqual=deepEqual
a.defaults=defaults
a.defaultsDeep=defaultsDeep
a.deprecate=deprecate
a.easeIn=easeIn
a.easeInOut=easeInOut
a.easeOut=easeOut
a.eatPossiblePromise=eatPossiblePromise
a.empty=empty
a.errorString=errorString
a.fract=fract
a.has=has
a.identity=identity
a.inherits=inherits
a.isInteger=isInteger
a.isPowerOfTwo=isPowerOfTwo
a.lerp=lerp
a.lerpAngle=lerpAngle
a.lineCircleIntersect=lineCircleIntersect
a.lineLineIntersect=lineLineIntersect
a.log2=log2
a.logdata=logdata
a.map01=map01
a.matchAll=matchAll
a.mdEscape=mdEscape
a.merge=merge
a.mix=mix
a.mod=mod
a.msToSS2020=msToSS2020
a.msToTimeString=msToTimeString
a.nearSame=nearSame
a.nearSameAngle=nearSameAngle
a.nextHighestPowerOfTwo=nextHighestPowerOfTwo
a.nop=nop
a.objectToSet=objectToSet
a.once=once
a.plural=plural
a.randomNot=randomNot
a.removeSymbols=removeSymbols
a.ridx=ridx
a.round100=round100
a.round1000=round1000
a.sanitize=sanitize
a.secondsSince2020=secondsSince2020
a.secondsToFriendlyString=secondsToFriendlyString
a.shortAngleDist=shortAngleDist
a.sign=sign
a.ss2020ToMS=ss2020ToMS
a.tail=tail
a.titleCase=titleCase
a.toArray=toArray
a.toNumber=toNumber
a.trimEnd=trimEnd
a.tweenBounceIn=tweenBounceIn
a.tweenBounceInOut=tweenBounceInOut
a.tweenBounceOut=tweenBounceOut
a.tweenElasticIn=tweenElasticIn
a.tweenElasticInOut=tweenElasticInOut
a.tweenElasticOut=tweenElasticOut
a.tweenExpoIn=tweenExpoIn
a.tweenExpoInOut=tweenExpoInOut
a.tweenExpoOut=tweenExpoOut
a.unpromisify=unpromisify
var o=e("assert")
var t=Math.PI,u=Math.abs,s=Math.floor,i=Math.min,n=Math.max,v=Math.random,l=Math.round,f=Math.pow,c=Math.sin,_=Math.sqrt
var d=2*t
a.EMAIL_REGEX=/^[^\s@]+@[^\s@]+\.[^\s@]+$/
a.VALID_USER_ID_REGEX=/^(?:fb\$|[a-z0-9])[a-z0-9_]{1,32}$/
function nop(){}function identity(e){return e}function once(e){var r=false
return function(){if(r)return
r=true
e.apply(void 0,arguments)}}function empty(e){for(var r in e)return false
return true}function easeInOut(e,r){var a=f(e,r)
return a/(a+f(1-e,r))}function easeIn(e,r){return 2*easeInOut(.5*e,r)}function easeOut(e,r){return 2*easeInOut(.5+.5*e,r)-1}function tweenExpoIn(e){return 0===e?0:f(2,10*e-10)}function tweenExpoOut(e){return 1===e?1:1-f(2,-10*e)}function tweenExpoInOut(e){return 0===e?0:1===e?1:e<.5?.5*f(2,20*e-10):1-.5*f(2,-20*e+10)}function tweenElasticIn(e){return c(t/2*13*e)*f(2,10*(e-1))}function tweenElasticOut(e){return c(t/2*-13*(e+1))*f(2,-10*e)+1}function tweenElasticInOut(e){return e<.5?.5*c(t/2*13*(2*e))*f(2,10*(2*e-1)):.5*(c(t/2*-13*(2*e-1+1))*f(2,-10*(2*e-1))+2)}function tweenBounceOut(e){if(e<1/2.75)return 7.5625*e*e
else if(e<2/2.75)return 7.5625*(e-=1.5/2.75)*e+.75
else if(e<2.5/2.75)return 7.5625*(e-=2.25/2.75)*e+.9375
else return 7.5625*(e-=2.625/2.75)*e+.984375}function tweenBounceIn(e){return 1-tweenBounceOut(1-e)}function tweenBounceInOut(e){return e<.5?(1-tweenBounceOut(1-2*e))/2:(1+tweenBounceOut(2*e-1))/2}function clone(e){if(!e)return e
return JSON.parse(JSON.stringify(e))}function merge(e,r){for(var a in r)e[a]=r[a]
return e}function has(e,r){return Object.prototype.hasOwnProperty.call(e,r)}function defaults(e,r){for(var a in r)if(!has(e,a))e[a]=r[a]
return e}function defaultsDeep(e,r){for(var a in r)if(!has(e,a))e[a]=r[a]
else{var t=e[a]
var i=r[a]
if("object"===typeof t&&!Array.isArray(t)&&"object"===typeof i&&!Array.isArray(i))defaultsDeep(t,r[a])}return e}function cloneShallow(e){return merge({},e)}function deepEqual(e,r){if(Array.isArray(e)){if(!Array.isArray(r))return false
if(e.length!==r.length)return false
for(var a=0;a<e.length;++a)if(!deepEqual(e[a],r[a]))return false
return true}else if("object"===typeof e){if("object"!==typeof r)return false
if(!e||!r)return!e&&!r
for(var t in e)if(!deepEqual(e[t],r[t]))return false
for(var i in r)if(void 0!==r[i]&&void 0===e[i])return false
return true}return e===r}function deepAdd(e,r){o(e&&r)
for(var a in r){var t=r[a]
var i=e[a]
if("object"===typeof t){o(t)
var n=e[a]=i||{}
o.equal(typeof n,"object")
deepAdd(n,t)}else{if(!i)i=0
o("number"===typeof i)
o("number"===typeof t)
e[a]=(i||0)+t}}}function clamp(e,r,a){return i(n(r,e),a)}function lerp(e,r,a){return(1-e)*r+e*a}function shortAngleDist(e,r){var a=(r-e)%d
return 2*a%d-a}function lerpAngle(e,r,a){var t=r+shortAngleDist(r,a)*e
if(t<0)t+=d
return t}function mix(e,r,a){return(1-a)*e+a*r}function map01(e,r,a){return(e-r)/(a-r)}function sign(e){return e<0?-1:e>0?1:0}function mod(e,r){return(e%r+r)%r}function log2(e){for(var r=1,a=0;;r<<=1,++a)if(r>=e)return a}function ridx(e,r){e[r]=e[e.length-1]
e.pop()}function tail(e){if(!e.length)return null
return e[e.length-1]}function round100(e){return l(100*e)/100}function round1000(e){return l(1e3*e)/1e3}function fract(e){return e-s(e)}function nearSame(e,r,a){return u(r-e)<=a}function nearSameAngle(e,r,a){return u(shortAngleDist(e,r))<=a}function titleCase(e){return e.split(" ").map(function(e){return""+e[0].toUpperCase()+e.slice(1)}).join(" ")}var h=1e-5
function lineCircleIntersect(e,r,a,t){var i=[r[0]-e[0],r[1]-e[1]]
var n=i[0]*i[0]+i[1]*i[1]
var o=2*(i[0]*(e[0]-a[0])+i[1]*(e[1]-a[1]))
var s=a[0]*a[0]+a[1]*a[1]
s+=e[0]*e[0]+e[1]*e[1]
s-=2*(a[0]*e[0]+a[1]*e[1])
var v=o*o-4*n*(s-=t*t)
if(u(n)<h||v<0)return false
var l=(-o+_(v))/(2*n)
var f=(-o-_(v))/(2*n)
if(l>=0&&l<=1||f>=0&&f<=1)return true
return false}function lineLineIntersect(e,r,a,t){var i=(t[1]-a[1])*(r[0]-e[0])-(t[0]-a[0])*(r[1]-e[1])
var n=(t[0]-a[0])*(e[1]-a[1])-(t[1]-a[1])*(e[0]-a[0])
var o=(r[0]-e[0])*(e[1]-a[1])-(r[1]-e[1])*(e[0]-a[0])
if(0===i){if(!n&&!o)return true
return false}var s=n/i
var v=o/i
if(s<0||s>1||v<0||v>1)return false
return true}function inherits(e,r){o("function"===typeof r)
var a=e.prototype
e.prototype=Object.create(r.prototype,{constructor:{value:e,enumerable:false,writable:true,configurable:true}})
for(var t in a)e.prototype[t]=a[t]
for(var i in r)e[i]=r[i]}function isPowerOfTwo(e){return 0===(e&e-1)}function nextHighestPowerOfTwo(e){--e
for(var r=1;r<32;r<<=1)e|=e>>r
return e+1}function logdata(e){if(void 0===e)return""
var r=JSON.stringify(e)
if(r.length<120)return r
return r.slice(0,117)+"...("+r.length+")"}function isInteger(e){return"number"===typeof e&&isFinite(e)&&s(e)===e}function toNumber(e){return Number(e)}function randomNot(e,r,a){var t
var i=a-r
do{t=s(r+v()*i)}while(t===e)
return t}function toArray(e){return Array.prototype.slice.call(e)}function arrayToSet(e){var r=Object.create(null)
for(var a=0;a<e.length;++a)r[e[a]]=true
return r}function objectToSet(e){return merge(Object.create(null),e)}function matchAll(e,r){var a=[]
var t
do{if(t=r.exec(e))a.push(t[1])}while(t)
return a}function callEach(e,r){if(e&&e.length){for(var a=arguments.length,t=new Array(a>2?a-2:0),i=2;i<a;i++)t[i-2]=arguments[i]
for(var n=0;n<e.length;++n)e[n].apply(e,t)}}var p=/[\uD800-\uDFFF\x00-\x1F\x7F\u1D54\u1D55\u2000-\u200F\u205F-\u206F\uFE00]/g
function sanitize(e){return(e||"").replace(p,"")}function plural(e,r){return r+(1===e?"":"s")}function capitalize(e){return e[0].toUpperCase()+e.slice(1)}function secondsToFriendlyString(e,r){var a=s(e/86400)
var t=s((e-=60*a*60*24)/3600)
var i=s((e-=60*t*60)/60)
e-=60*i
var n=[]
if(a){var o=s(a/365.25)
if(o){a-=s(365.25*o)
n.push(o+" "+plural(o,"year"))}n.push(a+" "+plural(a,"day"))}if(t)n.push(t+" "+plural(t,"hour"))
if(i||!n.length)n.push(i+" "+plural(i,"minute"))
if(r)n.push(e+" "+plural(e,"second"))
return n.join(", ")}function secondsSince2020(){return s(Date.now()/1e3)-1577836800}function dateToSafeLocaleString(r,a,e){var t
try{t=a?r.toLocaleDateString(void 0,e):r.toLocaleString(void 0,e)}catch(e){console.error(e,"(Using toString as fallback)")
t=a?r.toDateString():r.toString()}return t}function dateToFileTimestamp(e){function pad(e){return""+(e<10?0:"")+e}return e.getFullYear()+"-"+pad(e.getMonth()+1)+"-"+pad(e.getDate())+" "+pad(e.getHours())+"_"+pad(e.getMinutes())+"_"+pad(e.getSeconds())}function msToTimeString(e,r){var a=e%1e3
var t
var i
var n
n=(i=(t=e-a)-(t%=6e4))-(i%=36e5)
i/=6e4
return((n/=36e5)?n+":":"")+(n&&i<10?"0":"")+i+":"+((t/=1e3)<10?"0":"")+t+((r=r||{}).hide_ms?"":"."+(a<10?"00":a<100?"0":"")+a)}function removeSymbols(e){return e.replace(/[.,/\\@#£!$%^&*;:<>{}|?=\-+_`'"~[\]()]/g,"").replace(/\s{1,}/g," ")}var E=arrayToSet(["am","an","and","as","at","be","by","el","for","in","is","la","las","los","of","on","or","the","that","this","to","with"])
function cleanupStringArray(e){return e.filter(function(e){return e.length>1&&e.length<=32&&!E[e]})}function cleanStringSplit(e,r){return cleanupStringArray(removeSymbols(sanitize(e)).toLowerCase().split(r).map(function(e){return e.trim()}))}function eatPossiblePromise(e){if(e&&e.catch)e.catch(nop)}function errorString(e){var r=String(e)
if("[object Object]"===r)try{r=JSON.stringify(e)}catch(e){}if(e&&e.stack&&e.message)r=String(e.message)
return r.slice(0,600)}function deprecate(e,r,a){Object.defineProperty(e,r,{get:function get(){o(false,r+" is deprecated, use "+a+" instead")
return}})}var g="undefined"!==typeof process?process.nextTick:"undefined"!==typeof window&&window.setImmediate?window.setImmediate:function(e){return setTimeout(e,1)}
function callbackify(t){return function(){var r=this
var a=arguments[arguments.length-1]
o.equal(typeof a,"function")
var e=Array.prototype.slice.call(arguments,0,-1)
t.apply(this,e).then(function(e){if(a){g(a.bind(r,null,e))
a=null}}).catch(function(e){if(a){g(a.bind(r,e))
a=null}})}}function unpromisify(e){return function(){g(e.apply.bind(e,this,arguments))}}function msToSS2020(e){return s(e/1e3)-1577836800}function ss2020ToMS(e){return 1e3*(e+1577836800)}var m=/\s/
function trimEnd(e){var r=e.length
while(r>0&&e[r-1].match(m))--r
return e.slice(0,r)}function isDigit(e){return e>="0"&&e<="9"}var T="0".charCodeAt(0)
function cmpNumericSmart(e,r){var a=0
var t=0
while(a<e.length&&t<r.length)if(isDigit(e[a]))if(isDigit(r[t])){var i=0
while(isDigit(e[a])){i*=10
i+=e.charCodeAt(a++)-T}var n=0
while(isDigit(r[t])){n*=10
n+=r.charCodeAt(t++)-T}var o=i-n
if(o)return o}else return-1
else if(isDigit(r[t]))return 1
else{var s=e[a].toLowerCase().charCodeAt(0)-r[t].toLowerCase().charCodeAt(0)
if(s)return s
a++
t++}if(a<e.length)return 1
else if(t<r.length)return-1
else return 0}function mdEscape(e){return e.replace(/([\\[*_])/g,"\\$1")}var A={}
function asyncDictionaryGet(e,r,a,t){if("string"===typeof e)e=A[e]=A[e]||{}
var i=e
var n=i[r]
if(n){if(n.in_flight)n.in_flight.push(t)
else t(n.value)
return}i[r]=n={in_flight:[t]}
a(r,function(e){n.value=e
callEach(n.in_flight,n.in_flight=void 0,e)})}},{assert:void 0}],67:[function(e,r,a){"use strict"
var t=true
function verify(e,r){if(!e&&t)throw new Error("Assertion failed"+(r?": "+r:""))
return e}(function(e){e.ok=verify
function equal(e,r){if(e===r)return true
if(t)throw new Error('Assertion failed: "'+e+'"==="'+r+'"')
return false}e.equal=equal
function dothrow(e){t=e}e.dothrow=dothrow
function shouldThrow(){return t}e.shouldThrow=shouldThrow
function unreachable(e){verify(false)
return false}e.unreachable=unreachable})(verify=verify||{})
r.exports=verify},{}],68:[function(e,r,a){"use strict"
a.identity_mat4=a.identity_mat3=a.half_vec=void 0
a.ivec2=ivec2
a.ivec3=ivec3
a.m4TransformVec3=m4TransformVec3
a.mat4=a.mat3=void 0
a.mat4isFinite=mat4isFinite
a.unit_vec=a.rovec4=a.rovec3=a.rovec2=a.rovec1=a.roivec3=a.roivec2=void 0
a.v2abs=v2abs
a.v2add=v2add
a.v2addScale=v2addScale
a.v2angle=v2angle
a.v2copy=v2copy
a.v2dist=v2dist
a.v2distSq=v2distSq
a.v2div=v2div
a.v2dot=v2dot
a.v2floor=v2floor
a.v2iFloor=v2iFloor
a.v2iNormalize=v2iNormalize
a.v2iRound=v2iRound
a.v2iScale=v2iScale
a.v2length=v2length
a.v2lengthSq=v2lengthSq
a.v2lerp=v2lerp
a.v2linePointDist=v2linePointDist
a.v2mul=v2mul
a.v2normalize=v2normalize
a.v2round=v2round
a.v2same=v2same
a.v2scale=v2scale
a.v2set=v2set
a.v2sub=v2sub
a.v3add=v3add
a.v3addScale=v3addScale
a.v3angle=v3angle
a.v3clone=v3clone
a.v3copy=v3copy
a.v3cross=v3cross
a.v3determinant=v3determinant
a.v3dist=v3dist
a.v3distSq=v3distSq
a.v3div=v3div
a.v3dot=v3dot
a.v3floor=v3floor
a.v3iAdd=v3iAdd
a.v3iAddScale=v3iAddScale
a.v3iFloor=v3iFloor
a.v3iMax=v3iMax
a.v3iMin=v3iMin
a.v3iMul=v3iMul
a.v3iNormalize=v3iNormalize
a.v3iRound=v3iRound
a.v3iScale=v3iScale
a.v3iSub=v3iSub
a.v3length=v3length
a.v3lengthSq=v3lengthSq
a.v3lerp=v3lerp
a.v3min=v3min
a.v3mul=v3mul
a.v3mulMat4=v3mulMat4
a.v3normalize=v3normalize
a.v3perspectiveProject=v3perspectiveProject
a.v3pointBoxDistSq=v3pointBoxDistSq
a.v3pow=v3pow
a.v3round=v3round
a.v3same=v3same
a.v3scale=v3scale
a.v3scaleFloor=v3scaleFloor
a.v3set=v3set
a.v3sub=v3sub
a.v3zero=v3zero
a.v4add=v4add
a.v4clone=v4clone
a.v4copy=v4copy
a.v4dot=v4dot
a.v4fromRGBA=v4fromRGBA
a.v4lerp=v4lerp
a.v4mul=v4mul
a.v4mulAdd=v4mulAdd
a.v4same=v4same
a.v4scale=v4scale
a.v4set=v4set
a.v4zero=v4zero
a.vec1=vec1
a.vec2=vec2
a.vec3=vec3
a.vec4=vec4
a.zero_vec=a.zaxis=a.yaxis=a.xaxis=void 0
var t=e("gl-mat3/create")
var i=e("gl-mat4/create")
var n=Math.abs,o=Math.acos,s=Math.max,v=Math.min,l=Math.floor,f=Math.pow,u=Math.round,c=Math.sqrt
var _=a.mat3=t
var d=a.mat4=i
function vec1(e){return new Float32Array([e||0])}a.rovec1=vec1
function vec2(e,r){var a=new Float32Array(2)
if(e||r){a[0]=e
a[1]=r}return a}a.rovec2=vec2
function ivec2(e,r){var a=new Int32Array(2)
if(e||r){a[0]=e
a[1]=r}return a}a.roivec2=ivec2
function vec3(e,r,a){var t=new Float32Array(3)
if(e||r||a){t[0]=e
t[1]=r
t[2]=a}return t}a.rovec3=vec3
function ivec3(e,r,a){var t=new Int32Array(3)
if(e||r||a){t[0]=e
t[1]=r
t[2]=a}return t}a.roivec3=ivec3
function vec4(e,r,a,t){var i=new Float32Array(4)
if(e||r||a||t){i[0]=e
i[1]=r
i[2]=a
i[3]=t}return i}var h=a.rovec4=vec4
function frozenVec4(e,r,a,t){return h(e,r,a,t)}a.unit_vec=frozenVec4(1,1,1,1)
a.half_vec=frozenVec4(.5,.5,.5,.5)
a.zero_vec=frozenVec4(0,0,0,0)
a.identity_mat3=_()
a.identity_mat4=d()
a.xaxis=frozenVec4(1,0,0,0)
a.yaxis=frozenVec4(0,1,0,0)
a.zaxis=frozenVec4(0,0,1,0)
function v2abs(e,r){e[0]=n(r[0])
e[1]=n(r[1])
return e}function v2add(e,r,a){e[0]=r[0]+a[0]
e[1]=r[1]+a[1]
return e}function v2addScale(e,r,a,t){e[0]=r[0]+a[0]*t
e[1]=r[1]+a[1]*t
return e}function v2angle(e,r){var a=c((e[0]*e[0]+e[1]*e[1])*(r[0]*r[0]+r[1]*r[1]))
return o(v(s(a&&(e[0]*r[0]+e[1]*r[1])/a,-1),1))}function v2copy(e,r){e[0]=r[0]
e[1]=r[1]
return e}function v2dist(e,r){return c((e[0]-r[0])*(e[0]-r[0])+(e[1]-r[1])*(e[1]-r[1]))}function v2distSq(e,r){return(e[0]-r[0])*(e[0]-r[0])+(e[1]-r[1])*(e[1]-r[1])}function v2div(e,r,a){e[0]=r[0]/a[0]
e[1]=r[1]/a[1]
return e}function v2dot(e,r){return e[0]*r[0]+e[1]*r[1]}function v2floor(e,r){e[0]=l(r[0])
e[1]=l(r[1])
return e}function v2iFloor(e){e[0]=l(e[0])
e[1]=l(e[1])
return e}function v2lengthSq(e){return e[0]*e[0]+e[1]*e[1]}function v2length(e){return c(v2lengthSq(e))}function v2lerp(e,r,a,t){var i=1-r
e[0]=i*a[0]+r*t[0]
e[1]=i*a[1]+r*t[1]
return e}function v2mul(e,r,a){e[0]=r[0]*a[0]
e[1]=r[1]*a[1]
return e}function v2normalize(e,r){var a=r[0]*r[0]+r[1]*r[1]
if(a>0){a=1/c(a)
e[0]=r[0]*a
e[1]=r[1]*a}return e}function v2iNormalize(e){var r=e[0]*e[0]+e[1]*e[1]
if(r>0){r=1/c(r)
e[0]*=r
e[1]*=r}return e}function v2round(e,r){e[0]=u(r[0])
e[1]=u(r[1])
return e}function v2iRound(e){e[0]=u(e[0])
e[1]=u(e[1])
return e}function v2same(e,r){return e[0]===r[0]&&e[1]===r[1]}function v2scale(e,r,a){e[0]=r[0]*a
e[1]=r[1]*a
return e}function v2iScale(e,r){e[0]*=r
e[1]*=r
return e}function v2set(e,r,a){e[0]=r
e[1]=a
return e}function v2sub(e,r,a){e[0]=r[0]-a[0]
e[1]=r[1]-a[1]
return e}var p=vec2()
function v2linePointDist(e,r,a){v2sub(p,r,e)
var t=v2lengthSq(p)
if(!t)return v2dist(e,a)
var i=((a[0]-e[0])*p[0]+(a[1]-e[1])*p[1])/t
if(i<=0)return v2dist(e,a)
else if(i>=1)return v2dist(r,a)
v2addScale(p,e,p,i)
return v2dist(p,a)}function v3add(e,r,a){e[0]=r[0]+a[0]
e[1]=r[1]+a[1]
e[2]=r[2]+a[2]
return e}function v3iAdd(e,r){e[0]+=r[0]
e[1]+=r[1]
e[2]+=r[2]
return e}function v3addScale(e,r,a,t){e[0]=r[0]+a[0]*t
e[1]=r[1]+a[1]*t
e[2]=r[2]+a[2]*t
return e}function v3iAddScale(e,r,a){e[0]+=r[0]*a
e[1]+=r[1]*a
e[2]+=r[2]*a
return e}function v3angle(e,r){var a=c((e[0]*e[0]+e[1]*e[1]+e[2]*e[2])*(r[0]*r[0]+r[1]*r[1]+r[2]*r[2]))
return o(v(s(a&&(e[0]*r[0]+e[1]*r[1]+e[2]*r[2])/a,-1),1))}function v3clone(e){return e.slice(0)}function v3copy(e,r){e[0]=r[0]
e[1]=r[1]
e[2]=r[2]
return e}function v3cross(e,r,a){var t=r[0]
var i=r[1]
var n=r[2]
var o=a[0]
var s=a[1]
var v=a[2]
e[0]=i*v-n*s
e[1]=n*o-t*v
e[2]=t*s-i*o
return e}function v3determinant(e,r,a){var t=e[0]
var i=r[0]
var n=a[0]
var o=e[1]
var s=r[1]
var v=a[1]
var l=e[2]
var f=r[2]
var u=a[2]
return t*(u*s-v*f)+i*(-u*o+v*l)+n*(f*o-s*l)}function v3distSq(e,r){return(e[0]-r[0])*(e[0]-r[0])+(e[1]-r[1])*(e[1]-r[1])+(e[2]-r[2])*(e[2]-r[2])}function v3dist(e,r){return c(v3distSq(e,r))}function v3pointBoxDistSq(e,r,a){var t=e[0]-r[0]
var i=e[1]-r[1]
var n=e[2]-r[2]
return(t=t<0?-t:t>a[0]?t-a[0]:0)*t+(i=i<0?-i:i>a[1]?i-a[1]:0)*i+(n=n<0?-n:n>a[2]?n-a[2]:0)*n}function v3div(e,r,a){e[0]=r[0]/a[0]
e[1]=r[1]/a[1]
e[2]=r[2]/a[2]
return e}function v3dot(e,r){return e[0]*r[0]+e[1]*r[1]+e[2]*r[2]}function v3iFloor(e){e[0]=l(e[0])
e[1]=l(e[1])
e[2]=l(e[2])
return e}function v3floor(e,r){e[0]=l(r[0])
e[1]=l(r[1])
e[2]=l(r[2])
return e}function v3lengthSq(e){return e[0]*e[0]+e[1]*e[1]+e[2]*e[2]}function v3length(e){return c(v3lengthSq(e))}function v3lerp(e,r,a,t){var i=1-r
e[0]=i*a[0]+r*t[0]
e[1]=i*a[1]+r*t[1]
e[2]=i*a[2]+r*t[2]
return e}function v3iMax(e,r){e[0]=s(e[0],r[0])
e[1]=s(e[1],r[1])
e[2]=s(e[2],r[2])
return e}function v3min(e,r,a){e[0]=v(r[0],a[0])
e[1]=v(r[1],a[1])
e[2]=v(r[2],a[2])
return e}function v3iMin(e,r){e[0]=v(e[0],r[0])
e[1]=v(e[1],r[1])
e[2]=v(e[2],r[2])
return e}function v3mul(e,r,a){e[0]=r[0]*a[0]
e[1]=r[1]*a[1]
e[2]=r[2]*a[2]
return e}function v3iMul(e,r){e[0]*=r[0]
e[1]*=r[1]
e[2]*=r[2]
return e}function v3mulMat4(e,r,a){var t=r[0]
var i=r[1]
var n=r[2]
e[0]=t*a[0]+i*a[4]+n*a[8]
e[1]=t*a[1]+i*a[5]+n*a[9]
e[2]=t*a[2]+i*a[6]+n*a[10]
return e}function m4TransformVec3(e,r,a){var t=r[0]
var i=r[1]
var n=r[2]
e[0]=t*a[0]+i*a[4]+n*a[8]+a[12]
e[1]=t*a[1]+i*a[5]+n*a[9]+a[13]
e[2]=t*a[2]+i*a[6]+n*a[10]+a[14]
return e}function v3normalize(e,r){var a=r[0]*r[0]+r[1]*r[1]+r[2]*r[2]
if(a>0){a=1/c(a)
e[0]=r[0]*a
e[1]=r[1]*a
e[2]=r[2]*a}return e}function v3iNormalize(e){var r=e[0]*e[0]+e[1]*e[1]+e[2]*e[2]
if(r>0){r=1/c(r)
e[0]*=r
e[1]*=r
e[2]*=r}return e}function v3perspectiveProject(e,r,a){var t=r[0]
var i=r[1]
var n=r[2]
var o=.5/(a[3]*t+a[7]*i+a[11]*n+a[15]||1e-5)
e[0]=(a[0]*t+a[4]*i+a[8]*n+a[12])*o+.5
e[1]=(a[1]*t+a[5]*i+a[9]*n+a[13])*-o+.5
e[2]=a[2]*t+a[6]*i+a[10]*n+a[14]
return e}function v3pow(e,r,a){e[0]=f(r[0],a)
e[1]=f(r[1],a)
e[2]=f(r[2],a)
return e}function v3round(e,r){e[0]=u(r[0])
e[1]=u(r[1])
e[2]=u(r[2])
return e}function v3iRound(e){e[0]=u(e[0])
e[1]=u(e[1])
e[2]=u(e[2])
return e}function v3same(e,r){return e[0]===r[0]&&e[1]===r[1]&&e[2]===r[2]}function v3scale(e,r,a){e[0]=r[0]*a
e[1]=r[1]*a
e[2]=r[2]*a
return e}function v3scaleFloor(e,r,a){e[0]=l(r[0]*a)
e[1]=l(r[1]*a)
e[2]=l(r[2]*a)
return e}function v3iScale(e,r){e[0]*=r
e[1]*=r
e[2]*=r
return e}function v3set(e,r,a,t){e[0]=r
e[1]=a
e[2]=t
return e}function v3sub(e,r,a){e[0]=r[0]-a[0]
e[1]=r[1]-a[1]
e[2]=r[2]-a[2]
return e}function v3iSub(e,r){e[0]-=r[0]
e[1]-=r[1]
e[2]-=r[2]
return e}function v3zero(e){e[0]=e[1]=e[2]=0
return e}function v4add(e,r,a){e[0]=r[0]+a[0]
e[1]=r[1]+a[1]
e[2]=r[2]+a[2]
e[3]=r[3]+a[3]
return e}function v4clone(e){return e.slice(0)}function v4copy(e,r){e[0]=r[0]
e[1]=r[1]
e[2]=r[2]
e[3]=r[3]
return e}function v4dot(e,r){return e[0]*r[0]+e[1]*r[1]+e[2]*r[2]+e[3]*r[3]}function v4fromRGBA(e){return vec4((e>>>24)/255,((16711680&e)>>16)/255,((65280&e)>>8)/255,(255&e)/255)}function v4lerp(e,r,a,t){var i=1-r
e[0]=i*a[0]+r*t[0]
e[1]=i*a[1]+r*t[1]
e[2]=i*a[2]+r*t[2]
e[3]=i*a[3]+r*t[3]
return e}function v4mul(e,r,a){e[0]=r[0]*a[0]
e[1]=r[1]*a[1]
e[2]=r[2]*a[2]
e[3]=r[3]*a[3]
return e}function v4mulAdd(e,r,a,t){e[0]=r[0]*a[0]+t[0]
e[1]=r[1]*a[1]+t[1]
e[2]=r[2]*a[2]+t[2]
e[3]=r[3]*a[3]+t[3]
return e}function v4same(e,r){return e[0]===r[0]&&e[1]===r[1]&&e[2]===r[2]&&e[3]===r[3]}function v4scale(e,r,a){e[0]=r[0]*a
e[1]=r[1]*a
e[2]=r[2]*a
e[3]=r[3]*a
return e}function v4set(e,r,a,t,i){e[0]=r
e[1]=a
e[2]=t
e[3]=i
return e}function v4zero(e){e[0]=e[1]=e[2]=e[3]=0
return e}function mat4isFinite(e){return isFinite(e[0])&&isFinite(e[1])&&isFinite(e[2])&&isFinite(e[3])&&isFinite(e[4])&&isFinite(e[5])&&isFinite(e[6])&&isFinite(e[7])&&isFinite(e[8])&&isFinite(e[9])&&isFinite(e[10])&&isFinite(e[11])&&isFinite(e[12])&&isFinite(e[13])&&isFinite(e[14])&&isFinite(e[15])}},{"gl-mat3/create":void 0,"gl-mat4/create":void 0}]},{},[44])

//# sourceMappingURL=http://localhost:3500/sourcemap/auto/1750785793033/worker.bundle.js.map
