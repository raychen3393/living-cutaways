/* BURJ part — round 3: "nobody holds one pose for a minute". Runs last. Every static S.person whose pose is a plain
   string from the families below gets a slow, seeded cycle of compatible poses (seated people stay seated, standing
   people stay standing, sleepers sleep), so a minute's watching shows a page turned, a sip, a glance at the view. */
XS.part('burj', function (S) {
  var CY = {
    'sit': ['sit', 'sit+drink', 'sit', 'sit+read'], 'sit+read': ['sit+read', 'sit+read', 'sit+drink', 'sit'], 'sit+drink': ['sit+drink', 'sit', 'sit+read', 'sit+drink'],
    'sit+eat': ['sit+eat', 'sit+drink', 'sit+eat', 'sit'], 'sit+type': ['sit+type', 'sit+type', 'sit+drink', 'sit+write'], 'sit+phone': ['sit+phone', 'sit+type', 'sit+phone', 'sit'],
    'sit+write': ['sit+write', 'sit+read', 'sit+write', 'sit+drink'], 'type': ['type', 'type', 'sit+drink', 'sit+phone'],
    'read': ['read', 'read', 'drink', 'lookout'], 'reach': ['reach', 'read', 'reach', 'inspect'], 'inspect': ['inspect', 'reach', 'inspect', 'point'],
    'stir': ['stir', 'stir', 'reach', 'inspect'], 'scrub': ['scrub', 'scrub', 'reach'], 'phone': ['phone', 'phone', 'lookout', 'wave'], 'talk': ['talk', 'listen', 'talk', 'point'],
    'listen': ['listen', 'talk', 'listen', 'drink'], 'lookout': ['lookout', 'point', 'lookout', 'photo'], 'photo': ['photo', 'lookout', 'photo', 'point'], 'drink': ['drink', 'talk', 'drink', 'listen'],
    'eat': ['eat', 'talk', 'eat', 'drink'], 'stand': ['stand', 'lookout', 'stand', 'phone'], 'point': ['point', 'talk', 'point', 'lookout'], 'write': ['write', 'inspect', 'write', 'read'],
    'kneel': ['kneel', 'kneel', 'reach', 'sitGround'], 'sitGround': ['sitGround', 'sitGround', 'lounge'], 'carryStand': ['carryStand', 'carryStand', 'stand'], 'dance': ['dance', 'dance', 'cheer', 'clap'],
    'clap': ['clap', 'cheer', 'clap', 'talk'], 'crouch+inspect': ['crouch+inspect', 'crouch+inspect', 'crouch'], 'pray': ['pray', 'kneel', 'pray', 'pray']
  };
  var n = 0;
  S.people.forEach(function (p, i) {
    var c = p.ctrl; if (!c || c.type !== 0 || typeof c.pose !== 'string' || p.frame) return;
    var list = CY[c.pose]; if (!list) return;
    var per = 7 + 9 * XS.hash(i, 71), off = XS.hash(i, 72) * per * list.length, L = list;
    c.pose = function (t) { return L[Math.floor((t + off) / per) % L.length]; }; n++;
  });
  S.G.lifeCycled = n;
});
