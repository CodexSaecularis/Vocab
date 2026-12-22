(function() {
  "use strict";

  const notes = [
    {
      chinese: `<span class="zh">你</span>昨天<span class="zh">晚上</span>干嘛<span class="zh">去</span>了？<br>
      <span class="pinyin"><span class="zh2">nǐ</span> zuótiān<span class="zh2"> wǎnshang</span> gànmá<span class="zh2"> qù</span> le</span><br>
      <span class="lit"><span class="zh3">you</span> yesterday<span class="zh3"> evening</span> do-what<span class="zh3">-go</span> [past tense marker]</span><br>
      <span class="esp">Qué se fue ud. a hacer anoche?</span> <br><br>
      <span class="gold">去干嘛?</span> means "a qué? / qué necesita hacer allá?", but depending on the context, it can also mean "a qué va a ir (a hacer) ud. allá?" showing confusion or annoyance. For example, someone says they're going to attend a meeting, but you point out that the meeting is intended for managers, and ask why they're going, like questioning. Now, asking "你干嘛去了?" means why the person wasn't at the place you think they should be, like "dónde se metió usted?" with a "qué hace/está haciendo?" feeling. <span class="circle-word">道</span> —你干嘛去了? —我刚才去门口接了个电话 <span class="esp">—Dónde estaba? —Salí a la puerta a contestar una llamada.</span> <span class="circle-word">望</span> —我去趟银行 —(你)去干嘛? (or "去[place]干嘛?)<span class="esp"> —Voy ir al banco —A qué?</span><br>
      🧧 你干嘛呢? is a casual way to say "qué hace/está haciendo?". Simply "干嘛呢?" is an informal greeting (呢 <span class="pinyin">ne</span> is a softener). <span class="circle-word">德</span> —干嘛呢? —没干嘛, 咋了(什么事)? <span class="pinyin">—gànmá ne —méi gànmá, zǎ le (shénme shì)?</span> <span class="esp">—Qué más?/Qué está haciendo? —Nada. Qué?/Qué pasó?</span> <span class="circle-word">着</span> —干嘛呢? —我吃饭呢 <span class="esp">—Qué está haciendo? —Comiendo.</span> <span class="unpack">⟨WHERE</span> 呢 conversational marker for ongoing actions<span class="unpack">⟩</span> 🧧 干嘛? is very informal to genuinely ask "what are you doing?", that's why using the softener 呢 is advisable. But with the right tone, it can be a confrontational "what? what's the matter?" when someone's being annoying. When someone calls your name, you can respond with a "干嘛?" among friends or more politely "怎么了? / 什么事?"`,
      handwritten: `<span class="handwritten">你昨天晚上干嘛去了？</span><br>`,
      traditional: `你昨天晚上<span class="trad">幹</span>嘛去了？`,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E6%98%A8.png',
      'https://dragonmandarin.com/media/hanzi5-%E5%A4%A9.png',
      'https://dragonmandarin.com/media/hanzi5-%E6%99%9A.png',
      'https://dragonmandarin.com/media/hanzi5-%E4%B8%8A.png',
      'https://dragonmandarin.com/media/hanzi5-%E5%98%9B.png',
      'https://dragonmandarin.com/media/hanzi5-%E5%8E%BB.png',
      ],
      links: [
      { char: '昨天', url: 'https://forvo.com/search/%E6%98%A8%E5%A4%A9%E6%99%9A%E4%B8%8A/' },
      { char: '干嘛', url: 'https://forvo.com/search/%E5%B9%B2%E5%98%9B/' },
      ],
      english: `What were you up to last night?<br>
      What'd you get into last night?<br>
      What were you off doing last night?`,
      russian: `Чем ты вчера вечером занимался?<br>
      А чё ты вчера вечером делал? <br><br>
      <span class="sickle">☭</span> When someone calls your name, you respond "Да? / Чего? / Что случилось? / Что такое?"`,
      russianLinks: [
      { char: 'заниматься', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D0%BD%D0%B8%D0%BC%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      { char: 'делать', url: 'https://ru.wiktionary.org/wiki/%D0%B4%D0%B5%D0%BB%D0%B0%D1%82%D1%8C' },
      ]
    },
    {
      chinese: `<span class="zh">给</span>你<span class="zh">发</span>消息<span class="zh">都</span>没<span class="zh">回</span><br>
      <span class="pinyin"><span class="zh2">gěi</span> nǐ<span class="zh2"> fā</span> xiāoxi<span class="zh2"> dōu</span> méi<span class="zh2"> huí</span></span><br>
      <span class="lit"><span class="zh3">to-</span>you<span class="zh3"> send</span> message<span class="zh3"> even-</span>didn't<span class="zh3"> answer</span></span><br>
      <span class="esp">Te escribí y ni siquiera me respondiste</span> <br><br>
      <span class="gold">给你</span> is normally followed by a verb. 你 here is the recipient complement "to/for you", not the direct object being sent. The common pattern is 给你 + verb + obj to mean "te mando el/un + obj" It can be placed at the end (发消息给你), which it's grammatically fine, but the feeling is a bit different because it makes the message the thing you're especifically handling/sending, more like "el mensaje se lo mando a usted". For this latter construction, the use of 把 fits best. <span class="circle-word">畏</span> 那我把照片发给你, 你(再)自己弄就行 <span class="pinyin">nà wǒ bǎ zhàopiàn fā gěi nǐ, nǐ (zài) zìjǐ nòng jiùxǐng</span><span class="esp"> Entonces, la foto se la mando a usted/le mando la foto y ya ud. la arregla</span><span class="unpack">〔WHERE</span>  再 and then; 自己 uno mismo; 弄 do it/take care of it/sort it out/work on it; 就行 a fixed ending meaning "that'll do/that's fine/that's all you need to do"<span class="unpack">〕</span><br>
      🧧 你干嘛呢? is a casual way to say "qué hace/está haciendo?". Simply "干嘛呢?" is an informal greeting (呢 <span class="pinyin">ne</span> is a softener). <span class="circle-word">德</span> —干嘛呢? —没干嘛, 咋了(什么事)? <span class="esp">—Qué más?/Qué está haciendo? —Nada. Qué?/Qué pasó?</span> <span class="circle-word">着</span> —干嘛呢? —我吃饭呢 <span class="esp">—Qué está haciendo? —Comiendo. Qué?/Qué pasó?</span> 🧧 干嘛? is very informal to genuinely ask "what are you doing?", that's why using the softener 呢 is advisable. But with the right tone, it can be a confrontational "what? what's the matter?" when someone's being annoying. When someone calls your name, you can respond with a "干嘛?" among friends or more politely "怎么了? / 什么事?"`,
      handwritten: `<span class="handwritten">给你发消息都没回</span><br>`,
      traditional: `<span class="trad">給</span>你<span class="trad">發</span>消息都<span class="trad">沒</span>回`,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E5%8F%91.png',
      'https://dragonmandarin.com/media/hanzi5-%E6%B6%88.png',
      'https://dragonmandarin.com/media/hanzi5-%E5%9B%9E.png'
      ],
      links: [
      { char: '给你', url: 'https://forvo.com/search/%E7%BB%99%E4%BD%A0/' },
      { char: '发消息', url: 'https://forvo.com/search/%E5%8F%91%E6%B6%88%E6%81%AF/' },
      { char: 'sentence with 消息', url: 'https://forvo.com/search/%E9%AB%98%E5%85%B4/' },
      { char: '都', url: 'https://forvo.com/search/%E9%83%BD/' },
      { char: '没', url: 'https://forvo.com/search/%E6%B2%A1/' },
      { char: '回', url: 'https://forvo.com/search/%E5%9B%9E/' },
      ],
      english: `I wrote to you and you didn't reply.<br>
      I wrote you, and you stayed silent.`,
      russian: `Я тебе написала, а ты не ответил.<br>
      Я тебе отправляла сообщения, а ты не отвечал.<br>
      Я тебе писала, а ты молчал. <span class="esp">...te quedaste callado/y no dijiste nada.</span><br><br>
      <span class="sickle">☭</span> Why using imperfective and not perfective in the second and third examples? Написал, отправить, ответил are perfectly correct and actually more accurate for a one-time, completed action (like "te envié un mensaje y no respondiste"). But in casual complaints like this, Russians often use the imperfective to sound softer, less accusatory, or to emphasize "I was waiting and you kept ignoring me" rather than just stating a dry fact. Probably closer to "Le estaba escribiendo a ud. y no respondía" with an ongoing state. But again, the use of perfectives is totally fine.</span>`,
      russianLinks: [
      { char: 'писать', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C' },
      { char: 'отвечать', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D1%82%D0%B2%D0%B5%D1%87%D0%B0%D1%82%D1%8C' },
      { char: 'отправлять', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D1%82%D0%BF%D1%80%D0%B0%D0%B2%D0%BB%D1%8F%D1%82%D1%8C' },
      { char: 'молчать', url: 'https://ru.wiktionary.org/wiki/%D0%BC%D0%BE%D0%BB%D1%87%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">roll off the tongue</span> ☜ <span class="esp">fácil de pronunciar; sonar bien/bonito al pronunciar</span> <span class="usage">(feels poetic; it's not used very often, but you can hear it occasionally. Used usually for comedic or light-hearted moments.)</span><br>
      Something that rolls/trips off the tongue is easy/pleasant/enjoyable to say or pronounce. It can be used to refer to things such as a word, a name, a phrase, or a passage. <span class="skull">☠︎︎</span> <span class="example">The new company needs a name that rolls off the tongue.</span> <span class="skull">☠︎︎</span> <span class="example">The phrase "butter makes it better" rolls off the tongue.</span> (the phrase is easy or fun to say) <span class="skull">☠︎︎</span> <span class="example">I like to speak French because it just rolls of the tongue.</span> (French sounds nice or is easy to speak) <span class="skull">☠︎︎</span> <span class="example">Bart Herbert MacBricker's name doesn't roll off the tongue.</span> (his name is difficult to pronounce) <span class="skull">☠︎︎</span> <span class="example">My parents did a good job naming me. My name rolls off the tongue.</span> <span class="skull">☠︎︎</span> <span class="example">Joe is trying to come up with a slogan for his business, but everything he thinks of just doesn’t roll off the tongue.</span> <span class="skull">☠︎︎</span> <span class="example">Think of a slogan, but it has to be something that rolls off the tongue.</span><br><br>
      <span class="baal">𖤐︎</span> Add "like butter" to make it more creative/dramatic</span> <span class="skull">☠︎︎</span> [on whether a sentence sounds natural]<span class="example"> It rolls off the tongue like butter and sounds like something you'd hear between friends, partners, or family members in daily life.</span>`,
      russian: `приятно выгов<span class="stress">а</span>ривать<br>
      легко/приятно произнос<span class="stress">и</span>ть<br>
      звуч<span class="stress">и</span>т красиво<br><br>
      <span class="star">☆</span> Что-то, что приятно и легко выговаривать <span class="esp">Algo que sea bonito y fácil de decir/pronunciar.</span> <span class="or">или</span> Такое, чтобы звучало красиво <span class="esp">Que suene bonito.</span> <span class="star">☦</span> Подумай над названием, которое легко произносится <span class="esp">Piense en un nombre que sea fácil de pronunciar.</span>`,
      inflection: `<span class="aspect">сов:</span> выговорить`,
      russianLinks: [
      { char: 'выговаривать', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D1%8B%D0%B3%D0%BE%D0%B2%D0%B0%D1%80%D0%B8%D0%B2%D0%B0%D1%82%D1%8C' },
      { char: 'произносить', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%BE%D0%B8%D0%B7%D0%BD%D0%BE%D1%81%D0%B8%D1%82%D1%8C' },
      { char: 'звучать', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B2%D1%83%D1%87%D0%B0%D1%82%D1%8C' },
      { char: 'подумать', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%B4%D1%83%D0%BC%D0%B0%D1%82%D1%8C' },
      { char: 'подумать', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%B4%D1%83%D0%BC%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">slip of the tongue</span> ☜ <span class="esp">desliz</span> <span class="usage">(fairly common)</span><br>
      When you say "slip of the tongue" it usually means you've said something you weren't supposed to. <span class="skull">☠︎︎</span> <span class="example">And with the slip of the tongue I had spilled my biggest secret.</span>`,
      russian: `оговор<span class="stress">и</span>ться<br>
      огов<span class="stress">о</span>рка (сущ.)<br><br>
      Оговориться: неч<span class="stress">а</span>янно сказать что-то неправильное (исказить слово, употребить не то слово или выражение) <span class="star">☆</span> Ой, оговорился. Я хотел сказать 'вторник', а не 'четверг'. <span class="esp">Uy, se me fue. Quería decir martes, no jueves.</span> <span class="star">☦</span> Оговорка вышла <span class="esp">Fue un error</span><br>
      <span class="sickle">☭</span> Ой, это я не то сказал. Я имел в виду другое. <span class="esp">Uy, no era lo que quería decir. Me refiero/refería a otra cosa.</span><br>
      <span class="sickle">☭</span> Я не так в<span class="stress">ы</span>разился. Я хотел сказать, что это сложно, а не невозможно. <span class="esp">No me expresé bien. Quise decir que es difícil, no imposible.</span><br>
      <span class="sickle">☭</span> Я перепутал имена. Не Сергей, а Андрей. <span class="esp">Confundí los nombres. Era Sergey, no Andrey.</span><br>
      <span class="sickle">☭</span> прокол<span class="stress">о</span>ться (informal) means "embarrarla, cagarla", but often when you accidentally reveal something secret or make a social misstep, or even making a mistake that reveals incompetence. The noun is прок<span class="stress">о</span>л. <span class="star">☆</span> Это был мой прокол <span class="esp">Esa fue mi embarrada</span> <span class="star">☦</span> Он допустил прокол и всё испортил. <span class="esp">Cometió un error y lo arruinó todo.</span> <span class="star">☆</span> Не делай таких прок<span class="stress">о</span>лов на собес<span class="stress">е</span>довании <span class="esp">No cometas esos errores en la entrevista.</span> <span class="star">☦</span> Я чуть не проколся, но в<span class="stress">о</span>время замолч<span class="stress">а</span>л <span class="esp">Casi me voy de lengua pero me callé a tiempo.</span> <span class="star">☆</span> Все думали, что он эксперт, но он прокололся на первом вопросе. <span class="esp">Todos creían que era un experto, pero se enredó en la primera pregunta.</span> <span class="star">☦</span> На этом проколе его и поймали <span class="esp">Por ese error lo pillaron.</span>`,
      inflection: `<span class="aspect">сов:</span> огов<span class="stress">а</span>риваться
      <span class="aspect">несов:</span> выраж<span class="stress">а</span>ться <span class="aspect">сов:</span> в<span class="stress">ы</span>разиться
      <span class="aspect">несов:</span> прок<span class="stress">а</span>ливаться`,
      russianLinks: [
      { char: 'оговориться', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D0%B3%D0%BE%D0%B2%D0%BE%D1%80%D0%B8%D1%82%D1%8C%D1%81%D1%8F' },
      { char: 'иметь', url: 'https://ru.wiktionary.org/wiki/%D0%B8%D0%BC%D0%B5%D1%82%D1%8C' },
      { char: 'выражаться', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D1%8B%D1%80%D0%B0%D0%B6%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      { char: 'прокаливаться', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%BE%D0%BA%D0%B0%D0%BB%D1%8B%D0%B2%D0%B0%D1%82%D1%8C%D1%81%D1%8F#%D0%BF%D1%80%D0%BE%D0%BA%D0%B0%CC%81%D0%BB%D1%8B%D0%B2%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      { char: 'прокол', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%BE%D0%BA%D0%BE%D0%BB' },
      ],
    },
    {
      chinese: `<span class="zh">听到</span>这个<span class="zh">好</span>消息,<span class="zh"> 大家</span>都<span class="zh">高兴</span>坏<span class="zh">了</span><br>
      <span class="pinyin"><span class="zh2">tīndào</span> zhège<span class="zh2"> hǎo</span> xiāoxi, <span class="zh2"> dàjiā</span> dōu<span class="zh2"> gāoxìng</span> huài<span class="zh2"> le</span></span><br>
      <span class="lit"><span class="zh3">hear</span> that<span class="zh3"> good</span> news,<span class="zh3"> everybody</span> all<span class="zh3"> happy</span> [suffix:to the utmost]<span class="zh3"> [past tense marker]</span></span><br>
      <span class="esp">Todos nos pusimos todos contentos/super felices cuando escuchamos las (buenas) noticias</span><br><br>
      <span class="gold">高兴</span> means "happy/glad" and many times is interchangeable with 开心 <span class="pinyin">kāixī</span> and 快乐 <span class="pinyin">kuàilè</span>. 开心 is mostly just a more colloquial way to say 高兴. Also 快乐 is more oral than 高兴. 快乐 is sometimes used more to describe a person or an occasion whereas 高兴 mostly just describes a state of mind (so you can say 她是个快乐的人 but not 她是个高兴的人 when you want to say “she’s a happy person”). You can feel 高兴 hanging out with friends, you can feel 快乐 staying at home playing your favorite games and doing nothing. Use 快乐 when you wish someone for a happy holiday, like "生日快乐" <span class="pinyin">shēngrì kuàilè</span> <span class="esp">Feliz cumpleaños!</span> <span class="circle-word">冥</span> 我很快乐 = 我很开心 = 我很高兴 <span class="esp"> Estoy contento/feliz.</span> <span class="circle-word">本</span> 你今天怎么这么开心? <span class="pinyin">nǐ jīntiān zěnme zhème kāixīn</span><span class="esp"> Y hoy por qué tan contento?</span> <span class="circle-word">珍</span> 看到吃的我就高兴/开心了<span class="esp"> Me puse contento/me alegré al ver la comida</span><span class="unpack">〔WHERE</span> 吃的 food; 就 adds that "the moment I saw the food..." flavor, like "ahí mismo", very natural.<span class="unpack">〕</span></span><br>
      🧧 很 is not "very" in "我很高兴", it's just a linker when there's not a degree of the adjective, so you can't drop it when you want to say "I'm happy".<br>
      🧧 幸福 is a very broad, philosophical concept in Chinese culture, representing a supreme stage of happiness and overall positivity. It's used about life. I can feel 幸福 being around the people I love. <span class="circle-word">铸</span> 幸福跟钱有关系 <span class="pinyin">xìngfú gēn qián yǒu guānxi</span> <span class="esp">La felicidad está relacionada con el dinero.</span> <span class="circle-word">瑞</span> 幸福的人生 <span class="pinyin">xìngfú de rénshēng</span> <span class="esp">Una vida feliz.</span> <span class="circle-word">贱</span> <span class="pinyin">xìngfú de hūnyīn</span> <span class="esp">Un matrimonio feliz.</span> <span class="circle-word">咒</span> 幸福的婚姻 <span class="pinyin">xìngfú de tóngnián</span> <span class="esp">Una infancia feliz.</span><br><br>
      <span class="gold">大家都</span> When addressing a group, use 大家; but when the group does sth, use 大家都. <span class="circle-word">天</span> 这件事大家都知道 <span class="pinyin">zhè jiàn shì dàjiā zhīdào</span> <span class="esp">Eso todo el mundo lo sabe.</span> <span class="circle-word">识</span> 大家都来了吗? <span class="pinyin">dàjiā dōu lái le ma</span> <span class="esp">Llegaron todos?</span> <span class="circle-word">医</span> 谢谢大家 <span class="pinyin">xièxie dàjiā</span> <span class="esp">Gracias a todos!</span><br><br>
      <span class="gold">坏</span> as an adverb, it's generally used in spoken Chinese meaning "very/extremely" after a verb, not adjectives. <span class="circle-word">中</span> 忙坏 <span class="pinyin">máng huài</span> <span class="esp">ocupadísimo</span> <span class="circle-word">案</span> 我累坏了 <span class="pinyin">wǒ lèi huài le</span> <span class="esp">Estoy tan cansado!</span>`,
      handwritten: `<span class="handwritten">听到这个好消息 &nbsp大家都高兴坏了</span>`,
      traditional: `<span class="trad">聽</span>到<span class="trad">這個</span>好消息, 大<span class="trad">叫</span>都高<span class="trad">興壞</span>了`,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E5%9D%8F.png',
      'https://dragonmandarin.com/media/hanzi5-%E4%BA%8B.png',
      'https://dragonmandarin.com/media/hanzi5-%E8%B0%A2.png'
      ],
      links: [
      { char: '高兴', url: 'https://forvo.com/search/%E9%AB%98%E5%85%B4/' },
      { char: '开心', url: 'https://forvo.com/search/%E5%BC%80%E5%BF%83/' },
      { char: '快乐', url: 'https://forvo.com/search/%E5%BF%AB%E4%BA%86/' },
      { char: '生日快乐', url: 'https://forvo.com/search/%E7%94%9F%E6%97%A5%E5%BF%AB%E4%B9%90/' },
      { char: '怎么这么', url: 'https://forvo.com/search/%E6%80%8E%E4%B9%88%E8%BF%99%E4%B9%88/' },
      { char: '幸福', url: 'https://forvo.com/search/%E5%B9%B8%E7%A6%8F/zh/' },
      { char: '这件事', url: 'https://forvo.com/search/%E8%BF%99%E4%BB%B6%E4%BA%8B/' },
      { char: '大家都来了吗', url: 'https://forvo.com/search/%E5%A4%A7%E5%AE%B6%E9%83%BD%E6%9D%A5%E4%BA%86%E5%90%97/' },
      { char: '谢谢大家', url: 'https://forvo.com/search/%E8%B0%A2%E8%B0%A2%E5%A4%A7%E5%AE%B6/' },
      ],
      english: `<span class="title">rejoice</span> ☜ <span class="esp">regocijarse</span> <span class="usage">(uncommon)</span><br><br>
      <span class="baal">𖤐︎</span> It has a strong religious connotation in English, so it's not used very much outside of that. You often hear it used like "rejoice in God," which would mean to feel or show great happiness in [the presence] of God. Because of that, it actually sounds more like people are saying they are thanking or praising God for the happiness they're feeling when they're "rejoicing" in something. At the same time, it also implies that the happiness they're feeling is similar to that of the angels rejoicing in heaven. All in all, it's not a typical word choice for a lot of people. Most people would say they're "so happy" or "ecstatic."</span> <span class="skull">☠︎︎</span> <span class="example">Rejoice in the name of the Lord!</span> <br><span class="baal">𖤐︎</span> It's possible in other contexts, but it sounds dramatic. Say "rejoice in/at/over".</span> <span class="skull">☠︎︎</span> <span class="example">They were rejoicing in the completion of the task.</span> <span class="skull">☠︎︎</span> <span class="example">Rejoice in your efforts to help deliver groceries for the old lady.</span>`,
      russian: `р<span class="stress">а</span>доваться <span class="esp">alegrarse, disfrutar, regocijarse, estar contento</span><br>
      <br><span class="sickle">☭</span> It takes the dative case when meaning "alegrarse de algo/disfrutar de", and uses за to mean "alegrarse por alguien" <span class="star">☆</span> Я очень обрадовался (=был очень рад), когда увидел Настю. <span class="star">☦</span> Мы радовались тому, что наш сын поступил в университет. <span class="esp">Nos alegramos de que nuestro hijo entrara a la universidad</span> <span class="star">☆</span> Радуйся, что у тебя получилось. <span class="star">☦</span> Её зац<span class="stress">и</span>кленный на себе ум мешает ей искренне радоваться успехам других. <span class="esp">Su mentalidad egocéntrica le impide celebrar de manera sincera los éxitos de los demás.</span> <span class="star">☆</span> Она радовалась своей новой машине. <span class="esp">Disfrutaba de su nuevo carro.</span><br>
      <span class="sickle">☭</span> The standard perfective is обрадоваться, but it doesn't seem to go with за, in which case порадоваться should be used instead. You'd say обрадоваться чему-то, like "обрадоваться хорошей новости". <span class="star">☆</span>  Я бы хотела порадоваться за тебя, но не могу.<br>
      <span class="sickle">☭</span> Возрадоваться is more archaic/poetic/biblical.`,
      inflection: `<span class="aspect">сов:</span> обр<span class="stress">а</span>доваться`,
      russianLinks: [
      { char: 'радоваться', url: 'https://ru.wiktionary.org/wiki/%D1%80%D0%B0%D0%B4%D0%BE%D0%B2%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `They lived happily ever after. <span class="esp">Vivieron felices para siempre.</span>`,
      russian: `...и жили они долго и счастливо и <span class="stress-y">у</span>мерли в один день
      <br><span class="sickle">☭</span> It works on its own, but the extended version adds "и умерли в один день". Also, you might hear an alternate version: Стали они жить-поживать, да добра наживать.`,
      inflection: `<span class="aspect">сов:</span> умер<span class="stress">е</span>ть <span class="aspect">несов:</span> умир<span class="stress">а</span>ть`,
      russianLinks: [
      { char: 'умереть', url: 'https://ru.wiktionary.org/wiki/%D1%83%D0%BC%D0%B5%D1%80%D0%B5%D1%82%D1%8C' },
      { char: 'жить', url: 'https://ru.wiktionary.org/wiki/%D0%B6%D0%B8%D1%82%D1%8C' },
      ],
    },  
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">optical shop</span> ☜ <span class="esp">óptica</span><br>
      An optical shop is a retail store that sells eyeglasses, contact lenses, and other vision care products.<br><br>
      <span class="baal">𖤐︎</span> You can "book an eye exam" or "make an appointment for an eye exam" <span class="esp">pedir una consulta/valoración</span> to "get your eyes checked/assessed", that is for routine check-ups. <span class="skull">☠︎︎</span> <span class="example">I need to get an eye exam.</span> <span class="skull">☠︎︎</span> <span class="example">The doctor assessed my eyes for signs of glaucoma</span> /glɔˈkoʊmə, glaʊ-/<span class="example">.</span><br>
      <span class="baal">𖤐︎</span> An optometrist /ɒpˈtɒmɪtrɪst/ provides routine primary vision care, while an ophthalmologist /of′thəl mol′ə jist, -thə-, -thal-, op′-/ is a medical and surgical doctor who treats complex eye diseases</span><br>
      <span class="baal">𖤐︎</span> myopia /maɪˈoʊpiə/</span>`,
      englishImages: [
      'https://ashevilleeye.com/wp-content/uploads/20190424-3Z2A7797AEA.jpg',
      ],
      russian: `<span class="stress">о</span>птика
      магазин оптики <span class="or">или</span> салон оптики (although the latter seems more formal) <br><br>
      <span class="sickle">☭</span> Пойти пров<span class="stress">е</span>рить зрение <span class="esp">Ir a una valoración/a que le revisen los ojos.</span> To say "pedir una cita", say "записаться на приём" or "запизаться к окулисту/глазн<span class="stress">и</span>ку (разг.)" <span class="star">☆</span> Надо сходить проверить зрение. <span class="esp">Tengo que ir a que me revisen los ojos.</span> <span class="star">☦</span> Я записался к окулисту на завтра <span class="esp">Pedí una cita con el oftalmólogo para mañana.</span> <span class="star">☆</span> Где тут можно записаться на приём? <span class="esp">Dónde se puede pedir cita por acá?</span> <span class="star">☦</span> Надо глаза проверить, давно не был<span class="esp"> Tengo que revisarme los ojos, hace rato no voy.</span> <span class="star">☆</span> К глазнику записался, зрение проверить. Что-то плохо вижу вдаль.<span class="esp"> Pedí cita con el oftalmólogo pa' revisarme la vista. Veo algo mal de lejos.</span>`,
      inflection: `<span class="aspect">несов:</span> зап<span class="stress">и</span>сываться <span class="aspect">сов:</span> запис<span class="stress">а</span>ться`,
      russianLinks: [
      { char: 'проверить', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%BE%D0%B2%D0%B5%D1%80%D0%B8%D1%82%D1%8C' },
      { char: 'записываться', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D1%8B%D0%B2%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },  
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `What's the deal?<br><br>
      So what?`,
      russian: `А что? <span class="esp">Por? / Por qué la pregunta?</span><br>
      То есть: почему ты спрашиваешь? что-то случилось? <span class="star">☆</span> —Ты пойдёшь сегодня в магазни? —А что?<span class="esp"> —Hoy va a ir a la tienda? —Por?</span> <span class="star">☦</span> —Слушай, ты сегодня вечером свободен? —Вроде да. А что?<span class="esp"> —Oiga, hoy va a estar libre en la tarde? —Creería que sí. Por qué?</span><br><br>
      <span class="sickle">☭</span> It can also mean "y qué tiene de malo/raro?" when you think your behaviour or actions are okay and you justify them, or there's nothing wrong with a situation. A bit longer version is "А что такого? <span class="star">☆</span> А что такого плохого в том, чтобы отдыхать целый день?<span class="esp"> Y qué tiene de malo/qué hay de malo en descansar todo el día?</span> <span class="star">☦</span> —Ты почему взял чуж<span class="stress-y">у</span>ю ручку? —А что (такого)? Я просто полож<span class="stress-y">у</span> её на место.<span class="esp"> —Porqué cogió un lapicero que no es suyo? —Y qué tiene? Yo lo vuelvo a poner donde estaba.</span><br>
      <span class="sickle">☭</span> И что? <span class="esp"> Y? Algún problema?</span>`,
      inflection: `<span class="aspect">сов:</span> полож<span class="stress">и</span>ть <span class="aspect">несов:</span> класть / ложить`,
      russianLinks: [
      { char: 'чужой', url: 'https://ru.wiktionary.org/wiki/%D1%87%D1%83%D0%B6%D0%BE%D0%B9' },
      { char: 'положить', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%BB%D0%BE%D0%B6%D0%B8%D1%82%D1%8C' },
      ],
    },  
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `This side of a book is called "the spine", and the ones in this picture have raised beads.`,
      englishImages: [
      'https://media.istockphoto.com/id/185330935/photo/antique-books-on-a-shelf.jpg?s=612x612&w=0&k=20&c=rJ4mGQKdmOqUBmPM-brqiLZ3IMutXpqR4pdwFgooc-w=',
      ],
      russian: ``,
      inflection: `<span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },  
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">gap year</span> ☜ <span class="esp">año sabático</span><br>
      A gap year is a planned break of several months to a year taken from formal studies or work to focus on personal growth, travel, volunteering, or gaining job experience. <span class="skull">☠︎︎</span> <span class="example">I've taken a gap year from university.</span>`,
      russian: `год перерыв (general break year)
      академический отпуск (taken during university enrollment)<br><br>
      <span class="star">☆</span> —Ты уже поступил? —Нет, я взял год перерыва после школы. Хочу попутешествовать и понять, что вообще хочу. Гл<span class="stress">я</span>ну, что смогу за год сделать. <span class="esp"> —Ya entró (a la U)? —No, me tomé un año sabático después del colegio. Quiero viajar y pensar qué es lo que quiero. Voy a ver qué alcanzo a hacer este año.</span>`,
      inflection: `<span class="aspect">сов:</span> гл<span class="stress">я</span>нуть <span class="aspect">несов:</span> гляд<span class="stress">е</span>ть`,
      russianLinks: [
      { char: 'брать', url: 'https://ru.wiktionary.org/wiki/%D0%B1%D1%80%D0%B0%D1%82%D1%8C' },
      { char: 'глянуть', url: 'https://ru.wiktionary.org/wiki/%D0%B3%D0%BB%D1%8F%D0%BD%D1%83%D1%82%D1%8C' },
      ],
    },  
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">tongue in cheek</span> ☜ <span class="esp">en tono irónico, en broma</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I didn't want to be too serious, so I gave a tongue-in-cheek answer.</span> <span class="skull">☠︎︎</span> [someones leaves a link to an article and says "From a reputable source" ironically because the source is BBC. And the other person replies:] <span class="example">Nice tongue in cheek.</span>`,
      russian: `пошутить<br>
      <span class="star">☆</span> Ты серьёзно обиделся? Он же пошутил!<span class="esp"> En serio se ofendió? Obviamente él estaba bromeando.</span> <span class="unpack">⟨WHERE</span> же adds that "come on, obviously"<span class="unpack">⟩</span> <span class="star">☦</span> Он явно шутил, ты чего?<span class="esp"> Claramente él estaba bromeando, qué le pasa/ud. qué?</span>`,
      inflection: `<span class="aspect">несов:</span> шут<span class="stress">и</span>ть <span class="aspect">сов:</span> пошут<span class="stress">и</span>ть`,
      russianLinks: [
      { char: 'шутить', url: 'https://ru.wiktionary.org/wiki/%D1%88%D1%83%D1%82%D0%B8%D1%82%D1%8C' },
      ],
    },  
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">sweep under the rug</span> ☜ <span class="esp">ocultar, esconder, barrer debajo de la alfombra</span><br>
      <span class="skull">☠︎︎</span> <span class="example">To conceal wasted city spending, the mayor attempted to sweep it under the rug by cancelling the public council meeting.</span> <span class="skull">☠︎︎</span> <span class="example">Don't just sweep your problems under the rug, face them head-on and find a solution</span> <span class="skull">☠︎︎</span> <span class="example">I knew the military would try to sweep his death under the rug. I won't let those bastards get away with this!</span> <span class="skull">☠︎︎</span> <span class="example">The company tried to sweep the scandal under the rug, but the truth eventually came out.</span><br><br>
      <span class="baal">𖤐︎</span> "Sweep away", in one of its meanings, means to be carried off or removed by a strong force of nature, like a flood, wave, or gust of wind. </span> <span class="skull">☠︎︎</span> <span class="example">The flood swept away the bridge</span> <span class="esp">La inundación se llevó (por delante) el puente.</span><br>
      <span class="baal">𖤐︎</span> cover tracks <span class="esp">encubrir, tapar, borrar/ocultar  las huellas</span> <span class="skull">☠︎︎</span> <span class="example">He tried to cover his tracks, but they found him.</span> <span class="skull">☠︎︎</span> <span class="example">The company is covering up financial fraud.</span><br>
      <span class="baal">𖤐︎</span> hush up, silence <span class="esp">silenciar</span> <span class="skull">☠︎︎</span> <span class="example">The authorities are hushing this up</span> <span class="skull">☠︎︎</span> <span class="example">The problem has been hushed up for years.</span><br>
      <span class="baal">𖤐︎</span> bury = you bury something deep so it never surfaces <span class="esp">(=resurgir, asomarse, aparecer, salir, salir a la luz)</span> — like an embarrassing memory or a secret. <span class="skull">☠︎︎</span> <span class="example">She buried that memory deep in her soul.</span> <span class="skull">☠︎︎</span> <span class="example"> Don't bury this problem — it'll surface anyway.</span><br>
      <span class="baal">𖤐︎</span> "hide" and "conceal" are universal verbs that can replace a lot of the verbs above.`,
      russian: `скрывать (ocultar, esconder)
      замести следы (encubrir/borrar huellas)<br>
      замолчать (esconder/silenciar)<br><br>
      Замести naturally goes with следы <span class="star">☆</span> Они скрывают этот скандал от общественности<span class="esp"> Están ocultando ese escándalo del público.</span> <span class="star">☦</span> Он пытался замести следы, но его нашли<span class="esp"> Trató de borrar las huellas pero lo encontraron.</span> <span class="star">☆</span> Компания заметает следы финансовых махин<span class="stress">а</span>ций<span class="esp"> La empresa está encubriendo el fraude financiero.</span> <span class="star">☦</span> Не замалчивай ошибки — признай их.<span class="esp"> No ocultes tus errores — admítelos.</span> <span class="star">☆</span> Вл<span class="stress">а</span>сти замалчивают эту историю<span class="esp"> Las autoridades están silenciando este caso.</span><br><br>
      <span class="sickle">☭</span> Заметать/замести in slang is also "llevar" in the sense of being arrested <span class="star">☆</span> Его замел<span class="stress">и</span><span class="esp"> Se lo llevaron.</span><br>
      <span class="sickle">☭</span> Say всплыть when a problem or case surfaces <span class="star">☆</span> Эти факты вспл<span class="stress">ы</span>ли в результате финансовой проверки.<span class="esp"> Estos hechos salieron a la luz como resultado de una auditoría financiera.</span> <span class="star">☦</span> <span class="stress">И</span>стина всплыл<span class="stress">а</span><span class="esp"> La verdad salió a la luz.</span>`,
      inflection: `<span class="aspect">несов:</span> скрывать <span class="aspect">сов:</span> скрыть
      <span class="aspect">несов:</span> замет<span class="stress">а</span>ть <span class="aspect">сов:</span> замест<span class="stress">и</span>
      <span class="aspect">несов:</span> зам<span class="stress">а</span>лчивать <span class="aspect">сов:</span> замолч<span class="stress">а</span>ть
      <span class="aspect">несов:</span> признав<span class="stress">а</span>ть <span class="aspect">сов:</span> призн<span class="stress">а</span>ть
      <span class="aspect">несов:</span> всплыв<span class="stress">а</span>ть <span class="aspect">сов:</span> всплыть
      власть <span class="aspect">ж</span>`,
      russianLinks: [
      { char: 'скрывать', url: 'https://ru.wiktionary.org/wiki/%D1%81%D0%BA%D1%80%D1%8B%D0%B2%D0%B0%D1%82%D1%8C' },
      { char: 'заметать', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D0%BC%D0%B5%D1%82%D0%B0%D1%82%D1%8C' },
      { char: 'замалчивать', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D0%BC%D0%B0%D0%BB%D1%87%D0%B8%D0%B2%D0%B0%D1%82%D1%8C' },
      { char: 'признавать', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%B8%D0%B7%D0%BD%D0%B0%D0%B2%D0%B0%D1%82%D1%8C' },
      { char: 'власть', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D0%BB%D0%B0%D1%81%D1%82%D1%8C' },
      ],
    },  
    {
      chinese: `快关窗户, (要)不然雨会进来
      <span class="pinyin"><span class="zh2">kuài</span> guān<span class="zh2"> chuānghu,</span> (yào)bùrán<span class="zh2"> yǔ</span> huì<span class="zh2"> jìnlái</span></span><br>
      <span class="lit"><span class="zh3">quick</span> close<span class="zh3"> window,</span> or-else<span class="zh3"> rain</span> will<span class="zh3"> come-in</span></span><br>
      <span class="esp">Cierre la ventana, que si no se entra la lluvia.</span><br><br>
      <span class="gold">要不然</span> or more colloquially 不然 means "o si no..." Natives use it when they’re pointing out what could go wrong if you don’t do something. <span class="circle-word">志</span> 快点儿, (要)不然会迟到<span class="pinyin"> kuài diǎnr, (yào)bùrán huì chídào</span><span class="esp"> Córrale/Apúrele, que va a llegar tarde.</span> <span class="unpack">⟨WHERE</span> 迟到 arrive late<span class="unpack">⟩</span> <span class="circle-word">大</span> 你快跑，要不然就来不及了<span class="pinyin"> nǐ kuài pǎo, yàobùrán jiù láibují le</span><span class="esp"> Corra, que si no se le va a ser tarde</span> (=in the sense of not having enough time to do sth) <span class="unpack">⟨WHERE</span> 跑 run<span class="unpack">⟩</span> <span class="circle-word">济</span> 多喝点水, (要)不然容易生病<span class="pinyin"> duō hē diǎn shuǐ, (yào)bùrán róngyì shēngbìng</span><span class="esp"> Tome bastante agua, o puede que se enferme.</span> <span class="unpack">⟨WHERE</span> 容易 easy/likely<span class="unpack">⟩</span> <span class="circle-word">铭</span> 我们早点出发吧, (要)不然路上会很堵<span class="pinyin"> wǒmen zǎodiǎn chūfā ba, yàobùrán lùshang huì hěn dǔ</span><span class="esp"> Salgamos temprano, porque o si no va a haber más tráfico</span> <span class="unpack">⟨WHERE</span> 路上 on the road; 堵 block up (a road)<span class="unpack">⟩</span><br>
      🧧 儿 is generally northern accent, not used in Taiwan besides with its meaning "child/son". The 儿 drops the last consonant sound of the word that preceeds it. So 点 <span class="pinyin">diǎn</span> in 快点儿 becomes <span class="pinyin">diǎr</span>. Here are very frequent ones: 一点儿 a bit; 没事儿 it's nothing/nevermind; 这儿 here; 那儿 there; 哪儿 where?/anywhere/wherever; 一会儿 a moment (a Redditor says he's never heard this one said without the 儿); 好玩儿 fun; 羊肉串儿 lamb kebab; 冰块儿 ice cube; 吸管儿 straw. To write "wait a moment", use the 儿 -> 等一会儿.`,
      handwritten: `<span class="handwritten">快关窗户&nbsp;(&nbsp;要&nbsp;)不然雨会进来</span><br>`,
      traditional: `快<span class="trad">關</span>窗<span class="trad">戶</span>, (要)不然雨<span class="trad">會進來</span>`,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E5%BF%AB.png',
      'https://dragonmandarin.com/media/hanzi5-%E7%AA%97.png',
      'https://dragonmandarin.com/media/hanzi5-%E6%88%B7.png',
      'https://dragonmandarin.com/media/hanzi5-%E8%A6%81.png',
      'https://dragonmandarin.com/media/hanzi5-%E9%9B%A8.png',
      'https://dragonmandarin.com/media/hanzi5-%E8%BF%9B.png',
      'https://dragonmandarin.com/media/hanzi5-%E6%9D%A5.png',
      ],
      links: [
      { char: '不然', url: 'https://forvo.com/search/%E4%B8%8D%E7%84%B6/' },
      { char: '要不然', url: 'https://forvo.com/search/%E8%A6%81%E4%B8%8D%E7%84%B6/' },
      { char: '快点儿', url: 'https://forvo.com/search/%E5%BF%AB%E7%82%B9%E5%84%BF/' },
      { char: '迟到', url: 'https://forvo.com/search/%E8%BF%9F%E5%88%B0/' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `а то... <span class="esp">(porque o) si no...</span>
      <span class="star">☆</span> Веди себя хорошо, а то попадёшь в тюрьму.<span class="esp"> Pórtese bien, o si no, se va a la cárcel.</span> <span class="star">☦</span> Я сказала ему, что з<span class="stress">а</span>мужем, а то ведь не отстал бы.<span class="esp"> Le dije que estaba casada, porque es que o si no, no me dejaba (en paz), pues.</span> <span class="unpack">⟨WHERE</span>  ведь adds that "pues" flavor in the sense of "as we both know", like "it's obvious".<span class="unpack">⟩</span> <span class="star">☆</span> Спеши/Потороп<span class="stress">и</span>сь, а то опоздаем.<span class="esp"> Córrale porque o si no, nos coge la tarde.</span><br><br>
      <span class="sickle">☭</span> а то is used colloquially to mean "hell yeah / claro, obvio" <span class="star">☆</span> —Пойдёшь? —А то, конечно пойду<span class="esp"> —Viene? —Obvio que voy!</span>`,
      inflection: `<span class="aspect">несов:</span> попад<span class="stress">а</span>ть <span class="aspect">сов:</span> поп<span class="stress">а</span>сть
      <span class="aspect">несов:</span> отстав<span class="stress">а</span>ть <span class="aspect">сов:</span> отст<span class="stress">а</span>ть`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: 'попадать', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%BF%D0%B0%D1%81%D1%82%D1%8C' },
      { char: 'отстать', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D1%82%D1%81%D1%82%D0%B0%D1%82%D1%8C' },
      ],
    },  
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `interchangeable`,
      russian: `взаимозамен<span class="stress">я</span>емы`,
    },  
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      russian: `А что не так? <span class="esp">Y qué tiene (de malo)?</span>
      <span class="star">☆</span> Ну, а что не так с я<span class="stress">и</span>чницей? <span class="esp"> Y los huevos qué tienen de raro?</span> <span class="unpack">⟨WHERE</span> яичница is a dish made from eggs<span class="unpack">⟩</span> <span class="star">☦</span> А что не так с тем, как я одет?<span class="esp"> Y qué hay de malo en cómo visto?</span> <span class="star">☆</span> Что не так с твоим отцом?<span class="esp"> Qué le pasó a su papá?</span> (=what's the matter with your dad?) <span class="star">☦</span> —Зачем ты привёл дворн<span class="stress">я</span>гу в дом? —А что тут не так?<span class="esp"> —Para qué metió un perro de la calle a la casa? —Y qué tiene?</span> <span class="unpack">⟨WHERE</span> привёл is the past of привести (=traer)<span class="unpack">⟩</span> <span class="star">☆</span> —Давай, только не в то место, куда мы в прошлый раз ходили. —А что не так? Мне там нормально было.<span class="esp"> —Hágale, pero no al mismo lugar de la otra vez. —Qué tenía de malo? Para mí estuvo bien.</span> <span class="star">☦</span> —Этот фильм какой-то сучный. —А что не так? Мне он нравится.<span class="esp"> —Esa película es como aburrida. —Qué tiene? A mís me gusta. </span> <span class="star">☆</span> А что не так? Деньги у меня есть.<span class="esp"> Y qué? Tengo la plata.</span><br><br>
      <span class="sickle">☭</span> Other similar sentences: <span class="star">☆</span> Это не делается так. Делай так.<span class="esp"> Eso no se hace así. Hágalo así.</span> <span class="star">☦</span> С ним что-то не так.<span class="esp"> Algo le pasa (a él).</span> <span class="star">☆</span> Всё пошло не так.<span class="esp"> Todo salió mal.</span>`,
      inflection: `<span class="aspect">несов:</span> привод<span class="stress">и</span>ть <span class="aspect">сов:</span> привест<span class="stress">и</span>
      я<span class="stress">и</span>чница <span class="aspect">ж</span>`,
      russianLinks: [
      { char: 'привести', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%B8%D0%B2%D0%B5%D1%81%D1%82%D0%B8' },
      ],
    },  
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `облаж<span class="stress">а</span>ться <span class="esp">embarrarla</span><br>
      Какая разница между:<br>
      1. облажаться (slang)<br>
      2. проколоться (neutral)<br>
      3. промахн<span class="stress-y">у</span>ться (neutral) <span class="esp">fallar</span><br>
      По большому счёту это синонимы.
      Облажаться и проколоться - близкие по смыслу сл<span class="stress">е</span>нговые слова.<br>
      Проколоться - это сделать <span class="stress">я</span>вную ошибку, зам<span class="stress">е</span>тную окружающим (=<span class="esp">notable para los demás</span>). Сделать явным то, что вы старалиь скрыть.<br>
      Промахнуться - несёт отт<span class="stress">е</span>нок ош<span class="stress">и</span>бочного выбора (неправильный вариант, неправильный путь или образ действий). Буквально "промахн<span class="stress-y">у</span>ться" - это уд<span class="stress">а</span>рить или в<span class="stress">ы</span>стрелить мимо цели.<br>
      <span class="star">☆</span> В этот раз я не облажаюсь. <span class="star">☦</span> Вот так облажаешься один раз, а потом всё наперекос<span class="stress">я</span>к. <span class="esp">La embarras una vez y queda todo mal.</span> <span class="star">☆</span>  Только не налажай в этот раз, как ты обычно делаешь!<span`,
      inflection: `<span class="aspect">несов:</span> лаж<span class="stress">а</span>ть <span class="aspect">сов:</span> налаж<span class="stress">а</span>ть / облажаться
      <span class="aspect">несов:</span> прок<span class="stress">а</span>ливаться <span class="aspect">сов:</span> прокол<span class="stress">о</span>ться
      <span class="aspect">несов:</span> пром<span class="stress">а</span>хиваться <span class="aspect">сов:</span> промахн<span class="stress-y">у</span>ться
      <span class="aspect">несов:</span> нест<span class="stress">и</span> <span class="aspect">сов:</span> нанест<span class="stress">и</span>
      <span class="aspect">несов:</span> стрел<span class="stress">я</span>ть <span class="aspect">сов:</span> в<span class="stress">ы</span>стрелить
      <span class="aspect">несов:</span> удар<span class="stress">я</span>ть <span class="aspect">сов:</span> уд<span class="stress">а</span>рить`,
      russianLinks: [
      { char: 'облажаться', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D0%B1%D0%BB%D0%B0%D0%B6%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      { char: 'лажать', url: 'https://ru.wiktionary.org/wiki/%D0%BB%D0%B0%D0%B6%D0%B0%D1%82%D1%8C' },
      { char: 'проколоться', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%BE%D0%BA%D0%BE%D0%BB%D0%BE%D1%82%D1%8C%D1%81%D1%8F' },
      { char: 'промахнуться', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%BE%D0%BC%D0%B0%D1%85%D0%BD%D1%83%D1%82%D1%8C%D1%81%D1%8F' },
      { char: 'нести', url: 'https://ru.wiktionary.org/wiki/%D0%BD%D0%B5%D1%81%D1%82%D0%B8' },
      { char: 'ударить', url: 'https://ru.wiktionary.org/wiki/%D1%83%D0%B4%D0%B0%D1%80%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `Robbery (is) down 7.5% <span class="or">or</span> Robbery dropped/decreased 7.5%<br>
      The opposite is "[name of crime] up 7.5% <span class="or">or</span> spiked"<br>
      <span class="skull">☠︎︎</span> <span class="example">Subway crime has decreased — <u>second lowest</u> in 27 years.</span> <span class="skull">☠︎︎</span> <span class="example">Rape is up 4.1%</span> <span class="skull">☠︎︎</span> <span class="example">The increase in juvenile shooters piked by nearly 200%. That's a stat that's <u>looking really bad</u> here in the city.</span><br><br>
      <span class="baal">𖤐︎</span> Unlawful acts <span class="or">or</span> (criminal) offense <span class="or">or</span> criminal charges <span class="or">or</span> felonies <span class="esp">delito/crimen</span> (=a serious crime that carries a prison sentence):<br>
      - burglary: illegal entry into a building.<br>
      - arson /ˈɑrsən/ <span class="esp">incendio premeditado</span>: intentionally setting fire to a building, vehicle, or land.<br>
      - carjacking: stealing a car.<br>
      - (juvenile) shooting incidents<br>
      Note: misdemeanors <span class="esp">falta, delito menor</span> are not felonies, even though they may carry a jail sentence of less than a year. They're more serious than an infraction, but less than felonies.`,
      russian: ``,
      inflection: `<span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `A "die" is the word for a single cube, that is for one game piece; and "dice" for two or more.<br><br>
      <span class="baal">𖤐︎</span> Other game pieces:<br>
      - pawns: the chess pieces of the lowest value, and also the tokens in board games like parchis.<br>
      - tiles: thick squares or hexagons /ˈhɛksəˌgɑn/ (=a flat 6-sided polygon /ˈpɑliˌgɑn/).<br>
      - tokens: they refer to physical markers, chips, chits, or coins (tokens) for scoring, resource management, or tracking player actions; like for example the metal tokens (the dog, the top hat, the car).`,
      englishImages: [
      'https://assets.ltkcontent.com/images/162414/Die-vs-Dice_27c5571306.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">blare</span> ☜ <span class="esp">retumbar, sonar a todo volumen; estruendo</span><br>
      <span class="skull">☠︎︎</span> <span class="example">You could hear the sirens blaring</span> <span class="skull">☠︎︎</span> <span class="example">Music blared from a passing car.</span> <span class="skull">☠︎︎</span> <span class="example">The blare of the loudspeaker is hurting my ears.</span>`,
      englishImages: [
      'https://',
      'https://'
      ],
      russian: ``,
      inflection: `<span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `We're making our way up Manhattan here... up towards Midtown. <span class="esp">Aquí estamos andando en pleno Manhattan... dirigiéndonos hacia Midtown.</span>`,
      englishImages: [
      'https://',
      'https://'
      ],
      russian: ``,
      inflection: `<span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">karate chop</span> ☜<br>
      A downward strike with the outer edge of an open hand. People karate chop to break wooden boards or bricks. <br>
      <span class="skull">☠︎︎</span> <span class="example">I was following a guy yesterday, who was karate chopping signs on the street. There were some sidewalk signs, and he'd come karate chopping in, and fall in the process, and then yell at the sign. So he wasn't all there (=<span class="esp">no estaba en su sano juicio</span>).</span>`,
      englishImages: [
      'https://t4.ftcdn.net/jpg/05/41/55/25/360_F_541552529_kWDPcqO6KdhANl3oGMJGDwx5jZUH47t9.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">folding sidewalk sign <span class="or">or</span> A-frame sign</span> ☜<br>`,
      englishImages: [
      'https://www.slimlinewarehouse.com.au/static/products/7968/large_f1c117c3-9aa2-4cce-86ca-c1b96d9a4455.webp',
      ],
      russian: ``,
      inflection: `<span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">not be all there</span> ☜ <span class="esp">no estar en su sano juicio, no estar bien de la cabeza, estar chiflado</span><br>
      Not be mentally sound and act a bit crazy or foolish.
      <span class="skull">☠︎︎</span> <span class="example">He acts like he's not all there sometimes.</span> <span class="skull">☠︎︎</span> <span class="example">Don't mind him (=<span class="esp">No le hagas caso</span>), he's not all there.</span>`,
      russian: ``,
      inflection: `<span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">the be-all and end-all <span class="or">or simply</span> the be-all</span> ☜ <span class="usage">(very common)</span> <span class="esp">lo único (que importa); lo más de lo más</span><br>
      The most important thing (or the only important thing) and that it doesn’t need to be questioned. It can also mean the ultimate of something and don't need to look further for that type of thing. <span class="skull">☠︎︎</span> <span class="example">To many people Google is the be-all and end-all of search engines. Nobody talks about or uses any other search engines.</span> <span class="skull">☠︎︎</span> <span class="example">He thinks he is the be all and end all! (=he thinks too much of himself)</span> <span class="skull">☠︎︎</span> <span class="example">I think that is the be-all and end-all of this album. (=I think that nothing can beat this song on this album)</span>`,
      russian: ``,
      inflection: `<span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">nearly as much</span> ☜ <span class="esp">casi tanto como</span><br>
      <span class="title">not nearly as much</span> ☜ <span class="esp">no tanto, ni por asomo tanto</span><br>
      When using "not", you're comparing at least two things that are very far apart when it comes to a certain metric.
      <span class="skull">☠︎︎</span> <span class="example">You don't weigh nearly as much (as I do).</span> <span class="skull">☠︎︎</span> <span class="example">You're not worried nearly as much as you should be.</span> <span class="skull">☠︎︎</span> <span class="example">If you're gonna compare Los Angeles and homeless people <u>camping out on the streets</u>, I haven't seen nearly as much like there. I don't think there's a skid row (=<span class="esp">un bronx</span>) of New York.</span>`,
      russian: ``,
      inflection: `<span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `Что-нибудь слышно об этом? <span class="esp">Has escuchado algo de esto?</span>`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `стало известно, что... <span class="esp">se supo/conoció que...</span><br>
      <span class="star">☆</span> Стало известно, что на него готовили покушение.<span class="esp"> Se supo que le prepararon un atentado en su contra.</span>`,
      inflection: `<span class="aspect">несов:</span> станов<span class="stress">и</span>ться <span class="aspect">сов:</span> стать`,
      russianLinks: [
      { char: 'стать', url: 'https://ru.wiktionary.org/wiki/%D1%81%D1%82%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `покуш<span class="stress">е</span>ние <span class="esp">atentado, intento de asesinato</span><br>
      <span class="star">☆</span> На президента было соверш<span class="stress">е</span>но покушение<span class="esp"> Le realizaron un atentado al presidente.</span> <span class="star">☦</span> Вчера произошло покушение на банк<span class="stress">и</span>ра - в него стрел<span class="stress">я</span>ли.<span class="esp"> Ayer hubo un atentado contra un banquero - le dispararon.</span> <span class="star">☆</span> В результате покушения, никто не пострадал.<span class="esp"> Nadie resultó herido como resultado/consecuencia del intento de asesinato.</span> <span class="star">☦</span> Покушение на жизнь офиц<span class="stress">е</span>ра не обошл<span class="stress">о</span>сь без стрельб<span class="stress">ы</span>. <span class="esp"> El atentado contra el oficial no estuvo exento de disparos.</span>`,
      inflection: `<span class="aspect">несов:</span> совершать <span class="aspect">сов:</span> совершить
      <span class="aspect">несов:</span> пострад<span class="stress">а</span>ть <span class="aspect">сов:</span> страд<span class="stress">а</span>ть
      <span class="aspect">несов:</span> обход<span class="stress">и</span>ться <span class="aspect">сов:</span> обойт<span class="stress">и</span>сь`,
      russianLinks: [
      { char: 'совершать', url: 'https://ru.wiktionary.org/wiki/%D1%81%D0%BE%D0%B2%D0%B5%D1%80%D1%88%D0%B0%D1%82%D1%8C' },
      { char: 'пострадать', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D1%81%D1%82%D1%80%D0%B0%D0%B4%D0%B0%D1%82%D1%8C' },
      { char: 'обойтись', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D0%B1%D0%BE%D0%B9%D1%82%D0%B8%D1%81%D1%8C' },
      ],
    },
    {
      chinese: `每个地方都有"早点"<br>
      <span class="pinyin"><span class="zh2">měi</span> gè<span class="zh2"> dìfang</span> dōu <span class="zh2"> yǒu </span> zǎodiǎn</span><br>
      <span class="lit"><span class="zh3">each/every</span> [classifier]<span class="zh3"> place</span> all<span class="zh3"> have</span> "breakfast"</span><br>
      <span class="esp">En todos lados hay desayuno</span><br><br>
      <span class="gold">每</span> means "every", and it's normally used in the construction 每 + measure word +都. <span class="circle-word">丽</span> 我每天早上都吃早饭<span class="pinyin"> wǒ měitiān zǎoshang dōu chīzǎofàn</span><span class="esp"> Todas las mañanas desayuno.</span> <span class="unpack">⟨WHERE</span> 每天 everyday, 吃早饭 eat breakfast<span class="unpack">⟩</span> <span class="circle-word">珠</span> 我每次都点一样的菜<span class="pinyin"> wǒ měicì dōu diǎn yīyàng de cài</span><span class="esp"> Todas las veces pido el mismo plato</span> <span class="unpack">⟨WHERE</span> 菜 can be dropped to say 点一样的 (=pedir lo mismo); 菜 is used to refer to a specific dish<span class="unpack">⟩</span><br>
      🧧 每个人 <span class="esp">todos (y cada uno)</span> (points out individuals). 每一个人 stresses "each and everyone" <span class="circle-word">融</span> 我们每一个人都应该向他们学习<span class="pinyin"> wǒmen měiyīgèrén dōu yīnggāi xiàng tāmen xuéxí</span><span class="esp"> Cada uno de nosotros/Todos deberíamos aprender de ellos.</span> <span class="circle-word">吴</span> 每个人早上起床后都得刷牙<span class="pinyin"> měigèrén zǎoshang qǐchuáng hòu dōu děi shuāyá</span><span class="esp"> Todos tenemos que cepillarnos por la mañana después de levantarnos.</span> <span class="unpack">⟨WHERE</span> 后 after; 得 spoken way to say "have to"<span class="unpack">⟩</span><br>
      🧧 每场比赛 <span class="pinyin"> měi chǎng bǐsài</span> <span class="esp">cada partido/todos los partidos</span><br>
      🧧 每个周日 <span class="pinyin"> měigè zhōurì</span> <span class="esp">cada domingo/todos los domingos</span><br>
      🧧 每个阶段 <span class="pinyin"> měigè jiēduàn</span> <span class="esp">cada etapa/todas las etapas</span><br><br>
      <span class="gold">早点</span> seemingly is the word for "breakfast" on restaurant signs. 早饭 apparently refers more to the breakfast eaten at home or outside.`,
      handwritten: `每个地方都有&nbsp;"早点"`,
      traditional: `每<span class="trad">個</span>地方都有"早<span class="trad">點</span>"`,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E6%AF%8F.png',
      'https://dragonmandarin.com/media/hanzi5-%E6%96%B9.png',
      'https://dragonmandarin.com/media/hanzi5-%E6%9C%89.png',
      'https://dragonmandarin.com/media/hanzi5-%E6%A0%B7.png',
      'https://dragonmandarin.com/media/hanzi5-%E8%8F%9C.png',
      ],
      links: [
      { char: '每个', url: 'https://forvo.com/word/%E6%AF%8F%E4%B8%AA/#zh' },
      { char: '地方', url: 'https://forvo.com/search/%E5%9C%B0%E6%96%B9/zh/' },
      { char: '都有', url: 'https://forvo.com/search/%E9%83%BD%E6%9C%89//' },
      { char: '早点', url: 'https://forvo.com/search/%E6%97%A9%E7%82%B9/' },
      { char: '每天', url: 'https://forvo.com/search/%E6%AF%8F%E5%A4%A9/' },
      { char: '早上', url: 'https://forvo.com/search/%E6%97%A9%E4%B8%8A/' },
      { char: '吃早饭', url: 'https://forvo.com/search/%E5%90%83%E6%97%A9%E9%A5%AD/' },
      { char: '每次', url: 'https://forvo.com/search/%E6%AF%8F%E6%AC%A1/' },
      { char: '一样', url: 'https://forvo.com/search/%E4%B8%80%E6%A0%B7/' },
      { char: '菜', url: 'https://forvo.com/search/%E8%8F%9C/' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `If I were a teacher, <u>would I look like it?</u> <span class="or">or</span> If I were a teacher, <u>would I appear to be one?</u>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `疫情的关系大家都减薪，这是大事，你可需要去跟每一个人解释清楚<br>
      <span class="pinyin">yìqíng de guānxi dàjiā dōu jiǎnxīn, zhè shì dàshì, nǐ kě xūyào qù gēn měiyīgèrén jiěshì qīngchu</span><br>
      <span class="lit">pandemic-de-relation everyone all to-cut-wages, this is major-event, you certainly need go with everyone to-explain to-be-clear</span><br>
      <span class="esp">Todos han sufrido recortes salariales debido a la pandemia; esto es muy importante y hay que explicárselo claramente a todo el mundo.</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `—People sometimes <u>run out</u> with a sandwich (without paying), but when they get caught, sometimes they give it up [the sandwich], sometimes they don't.<br>
      —<u>Is there a lot of that these days?</u> (=has it happened a lot recently?)<br>
      —Well, I've seen it in this store, not in the other stores, tho. I would say at this location - pretty common.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `The security guard wanted to speak <u>on camera</u>, but he couldn't in uniform, so I <u>kept him off camera</u> [while recording].`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `On my way back from work, it's always a <u>single ride</u> (=I don't have to pay the metro and metrocable separately).`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">kick in</span> ☜ <span class="esp">tener efecto; empezar a (hacer viento, llover, etc.)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Adrenaline kicked in and I ran faster.</span> <span class="skull">☠︎︎</span> <span class="example">Her maternal instincts kicked in.</span> <span class="skull">☠︎︎</span> <span class="example">The pain kicked in about an hour later.</span> <span class="skull">☠︎︎</span> <span class="example">The jet lag is really kicking in now.</span> <span class="skull">☠︎︎</span> <span class="example">Nice breeze has kicked in.</span> <span class="esp">Empezó a hacer una rica brisa.</span> <span class="skull">☠︎︎</span> <span class="example">The rain kicked in just as we left.</span> <span class="skull">☠︎︎</span> <span class="example">The burglar kicked in the door (look at the image below).</span>`,
      englishImages: [
      'https://res.cloudinary.com/jerrick/image/upload/c_scale,f_jpg,q_auto/svjizsixfivzeqzlevdz.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">take on</span> ☜ <span class="esp">asumir (un desafío, trabajo); enfrentarse (a un oponente); cobrar (un significado, cualidad); contratar (empleados)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I took on too much work</span> <span class="skull">☠︎︎</span> <span class="example">They're ready to take on the champions.</span> <span class="skull">☠︎︎</span> <span class="example">Her face took on a worried expression.</span> <span class="skull">☠︎︎</span> <span class="example">The city takes on a magical feel at night.</span> <span class="esp">La ciudad cobra un aire mágico por la noche.</span> <span class="skull">☠︎︎</span> <span class="example">Stores take on extra employees during Christmas.</span> <span class="skull">☠︎︎</span> <span class="example">Many students take on a lot of debt while they are studying at university.</span> <span class="esp">Mucho estudiantes adquieren...</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">...is a lot of that...</span> ☜ <span class="esp">...y tiene mucho de...; y se debe en gran parte a...</span><br>
      <span class="skull">☠︎︎</span> <span class="example">This city takes on a lot of different energies, and this part of the city slows it down, lowers the heart rate, blood pressure, and <u>it's a lot of that</u> almost European style.</span> <span class="skull">☠︎︎</span> <span class="example">His music is a lot of that 90s alternative feel.</span> <span class="skull">☠︎︎</span> <span class="example">—Why do you like her? —It's a lot of that confidence she has.</span> <span class="skull">☠︎︎</span> <span class="example">I love this restaurant. It's a lot of that homemade comfort food feel.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `I work for [facility maintenance provider company]. Just handyman work. <span class="esp">Trabajo en X. Haciendo arreglos/reparaciones.</span><br>
      A handyman (=empleado de mantenimiento) is a worker who does small repairs and makes things in houses or buildings.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">seizure</span> /ˈsiʒɚ/ ☜ <span class="esp">convulsión</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Yesterday I had a seizure.</span> <span class="skull">☠︎︎</span> <span class="example">What does a seizure actually feel like?</span><br><br>`,
      englishLinks: [
      { char: 'seizure', url: 'https://forvo.com/search/seizure/en_usa/' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="esp">pasar por caja</span> go through the checkout, pay at the counter, go to the register<br>
      <span class="skull">☠︎︎</span> <span class="example">I walked out without going through the checkout = I left without paying.</span><br><br>
      <span class="baal">𖤐︎</span> Where are the registers(US)/checkouts(UK)? <span class="esp">Dónde están las cajas?</span><br>
      <span class="baal">𖤐︎</span> Where's the express lane? <span class="esp">Dónde está la caja rápida?</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `I had to move some things around to fit my schedule <span class="esp">Tuve que reacomodar unas cosas para cuadrar mis horario.</span><br>
      <span class="or">or</span><br>
      I had to rearrange/shuffle some things to align my schedule.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">shuffle</span> ☜<br>
      <span class="skull">☠︎︎</span> <span class="example">She stood there, shuffling her feet, waiting for the bus to arrive.</span> <span class="esp">...arrastrando los pies,...</span> (=moving your feet back and forth on the floor because you feel nervous or bored) <span class="skull">☠︎︎</span> <span class="example">He shuffled across the floor</span> (=walk slowly by sliding your feet without lifting them fully off the ground) <span class="skull">☠︎︎</span> <span class="example">The dealer shuffled the cards before passing them out.</span> <span class="skull">☠︎︎</span> <span class="example">Whose turn is to shuffle and deal?</span> <span class="esp">A quién le toca revolver y pasar?</span> <span class="skull">☠︎︎</span> <span class="example">The manager shuffled the shooting order</span> <span class="esp">El entrenador revolvió/cambió el orden de los pateadores.</span> <span class="skull">☠︎︎</span> <span class="example">I like to shuffle my playlist.</span><br><br>
      <span class="baal">𖤐︎</span> 'shuffle' is also a <u>style of dance</u>.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">noose</span> /nus/ ☜ <span class="esp">horca, soga; nudo corredizo, laso</span><br>
      A loop formed in a cord or rope by means of a slipknot; it binds /baɪnd/ <span class="esp">(=se amarra)</span> tighter as the rope is pulled.<br>
      <span class="skull">☠︎︎</span> <span class="example">Steve was sentenced to the noose for his crime.</span> <span class="skull">☠︎︎</span> <span class="example">Kyle tied the rope into a noose.</span> <span class="skull">☠︎︎</span> <span class="example">He tied a noose at the end of the rope</span> <span class="skull">☠︎︎</span> <span class="example">They found a rope with a noose hanging from the tree.</span> <span class="skull">☠︎︎</span> <span class="example">The debt felt like a noose around his neck.</span> <span class="esp">La deuda se sentía como una soga al cuello.</span> <span class="example">The deadline is Friday, and the noose is tightening/closing in.</span>`,
      englishImages: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvHCBrb5PV8PHa1eF6Knk5vgzKxsqs2AQhriB9QozeTpN5MGGJX4RJsqk&s=10',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      russian: `вторг<span class="stress">а</span>ться <span class="esp">invadir, intervenir, entrometerse, inmiscuirse</span><br>
      It's used in formal settings, but can be used in conversations like in the first example below, although лезть is preferred in daily speech in the others.<br>
      <span class="star">☆</span> Вторгаться в моё личное пространство <span class="esp">Invadir mi espacio privado.</span> <span class="star">☦</span> Вторгаться в Ирак.`,
      inflection: `<span class="aspect">несов:</span> вторг<span class="stress">а</span>ться <span class="aspect">сов:</span> вт<span class="stress">о</span>ргнуться
      <span class="aspect">несов:</span> лезть <span class="aspect">сов:</span> полезть`,
      russianLinks: [
      { char: 'вторгаться', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D1%82%D0%BE%D1%80%D0%B3%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      { char: 'лезть', url: 'https://ru.wiktionary.org/wiki/%D0%BB%D0%B5%D0%B7%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      russian: `лезть <span class="esp">escalar; meterse, intrometerse</span><br>
      <span class="star">☆</span> Не лезь не в своё дело <span class="esp">No se meta en lo que no es de usted.</span> <span class="star">☦</span> Она любит лезть в чужие дела <span class="star">☆</span> Хватит лезть куда не просят. <span class="esp">Deje de meterse donde lo llaman.</span> <span class="star">☦</span> Не лезь, сука ёбаный. Она тебя сожрёт. <span class="esp">Hijueputa marica, no se vaya meter. Se lo va a comer!</span>`,
      inflection: `<span class="aspect">несов:</span> лезть <span class="aspect">сов:</span> полезть
      <span class="aspect">несов:</span> сжир<span class="stress">а</span>ть <span class="aspect">сов:</span> сожр<span class="stress">а</span>ть`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: 'лезть', url: 'https://ru.wiktionary.org/wiki/%D0%BB%D0%B5%D0%B7%D1%82%D1%8C' },
      { char: 'соржать', url: 'https://ru.wiktionary.org/wiki/%D1%81%D0%BE%D0%B6%D1%80%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      russian: `Это другое уровень. <span class="esp">Eso ya es otro nivel.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      russian: `В смысле? <span class="esp">Cómo así? En qué sentido?</span><br>
      <span class="sickle">☭</span> It can be used as part of the answer. <span class="star">☆</span> В мысле, это красивое платье.<span class="esp"> Pues, o sea, es un vestido bonito.</span> (=здесь "в смысле" представляется как "имею в виду")`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `влиять на + вин. п. <span class="esp">influir, afectar, impactar</span><br>
      <span class="star">☆</span> Разв<span class="stress">и</span>тие производства влияет на рост экономики<span class="esp"> El desarrollo de la producción influye en el crecimiento económico</span><br><br>
      <span class="sickle">☭</span> "Влиять" может использоваться в различных контекстах - позитивном, негативном или нейтральном. "Ск<span class="stress">а</span>зываться на чём-то" часто употребляется в негативном смысле. <span class="star">☆</span> Пь<span class="stress">я</span>нство ск<span class="stress">а</span>зывается на здоровье.<span class="esp"> Beber afecta a tu salud.</span>`,
      inflection: `<span class="aspect">несов:</span> влиять <span class="aspect">сов:</span> повлиять
      <span class="aspect">несов:</span> сказываться <span class="aspect">сов:</span> сказ<span class="stress">а</span>ться`,
      russianLinks: [
      { char: 'влиять', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D0%BB%D0%B8%D1%8F%D1%82%D1%8C' },
      { char: 'сказываться', url: 'https://ru.wiktionary.org/wiki/%D1%81%D0%BA%D0%B0%D0%B7%D1%8B%D0%B2%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      russian: `Если будет пиво, мне будет отвратительно. <span class="esp">Si tomo cerveza, me voy a sentir horrible.</span><br>
      Я стараюсь пить, когда... ну, когда двигаюсь. То есть, если я пошла там танцевать куда-то в караоке, я пью. А дома просто сидеть пить, я так не делаю. <span class="esp">Trato de tomar cuando estoy moviéndome, o sea si voy a algún lado a bailar o al karaoke, entonces sí tomo. Pero en la casa sentarme a tomar, no.</span>`,
      inflection: `<span class="aspect">несов:</span> сидеть
      <span class="aspect">несов:</span> пить <span class="aspect">сов:</span> в<span class="stress">ы</span>пить
      <span class="aspect">несов:</span> стараться <span class="aspect">сов:</span> постараться`,
      russianLinks: [
      { char: 'сидеть', url: 'https://ru.wiktionary.org/wiki/%D1%81%D0%B8%D0%B4%D0%B5%D1%82%D1%8C' },
      { char: 'пить', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%B8%D1%82%D1%8C' },
      { char: 'стараться', url: 'https://ru.wiktionary.org/wiki/%D1%81%D1%82%D0%B0%D1%80%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: `好 | 好的 | 好啦 | 好吧 | 好了 | 好啊<br>
      <span class="esp">bueno, listo, ok, hágale</span><br><br>
      All these three mean "ok, got it, sure". The first one is neutral/formal, the second is informal as well as the third. They are ways to respond to acknowledge what someone said (=listo), accept a request or suggestion (=hágale, sí), or confirm that you understand or are following along in a conversation, even reluctantly.<br><br>
      <span class="gold">好</span> (informal) A general and neutral response, like when a waitress comes to you and asks if you'd like ice in your water, and you answer "好 ok".<br><br>
      <span class="gold">好的</span> (formal and polite, can still be used with friends) When responding respectfully. <span class="circle-word">如</span> —你需要每天吃这个药, 一天三次. —好的 (or simply 好).<span class="pinyin"> —nǐ xūyào měitiān chī zhège yào, yī tiān sān cì —hǎode</span><span class="esp"> —Ud. necesita tomarse esta medicina, tres veces al día. —Bueno.</span> <span class="circle-word">亡</span> —我们去看电影吧. —好的.<span class="pinyin"> —wǒmen qù kàn diànyǐng ba. —hǎode.</span><span class="esp"> —Veámonos una película/Vayamos a cine. —Bueno, hágale.</span> <span class="circle-word">素</span> —明天三点见 —好的, 不见不散<span class="pinyin"> —míngtiān sāndiǎn jiàn —hǎode, bùjiànbùsàn</span><span class="esp"> —Mañana nos encontramos/vemos a las 3. —Hágale, nos vemos (allá).</span> <span class="unpack">⟨WHERE</span> 三点 3 o'clock<span class="unpack">⟩</span> <span class="circle-word">着</span> —我把地址发给你了 —好的, 收到(了)<span class="pinyin"> —wǒ bǎ dǐzhǐ fā gěi nǐ (le). —hǎode, shōudào le.</span><span class="esp"> —Le mandé la dirección. —Listo, ya la recibí.</span> <span class="unpack">⟨WHERE</span> 收到 receive<span class="unpack">⟩</span> <span class="circle-word">境</span> 好的, 我会尽快完成 <span class="pinyin">hǎode, nǐ huì jǐnkuài wánchéng</span> <span class="esp">Listo, hágale. Lo termino lo más pronto posible.</span> <span class="unpack">⟨WHERE</span> 尽快 as soon as possible; 完成 to complete<span class="unpack">⟩</span><br><br>
      <span class="gold">好啦</span> Used to express a little impatience (=sí, ya, ya escuché). <span class="circle-word">传</span> 她说了太多次这个故事, 所以她的儿子说: "好啦，我已经知道了"<span class="pinyin"> tā shuō le tài duōcì zhège gùshì, suǒyǐ tā de érzi shuō: "hǎola, wǒ yǐjīng zhīdào le"</span><span class="esp"> Ella había contado esa historia tantas veces que su hijo le dijo, "Sí-sí, ya me la sé."</span> <span class="unpack">⟨WHERE</span>故事 story; 儿子 son; 已经 already<span class="unpack">⟩</span><br>Also used to gently persuade someone to stop (=bueno, ya, ya [but softer and warmer]) <span class="circle-word">觉</span> 好啦, 你不要生气了. <span class="pinyin">hǎola, nǐ bùyào shēngqì le</span> <span class="esp">Bueno, ya, no se ponga bravo.</span><br>Used to introduce a sentence, resume a conversation, change the topic... <span class="circle-word">孟</span> 他打断了我们的对话, 说: "好啦, 你们想吃什么? <span class="pinyin">tā dǎduàn le wǒmen de duìhuà, shuō: "hǎola, nǐmen xiǎng chī shénme?</span> <span class="esp">Interrupió la conversación y dijo, "Qué quiere comer?"</span><br><br>
      <span class="gold">好吧</span> is the reluctant "bueno", showing a hint of resignation or concession, like lack of enthusiasm, like "fine, whatever". <span class="circle-word">画</span> —你必须十点前回家 —好吧, 我知道了 <span class="pinyin">—nǐ bìxū shí diǎn qián huí jiā —hǎoba, wǒ zhīdào le</span> <span class="esp">Ud. tiene que volver a la casa antes de las 10. —Sí, bueno, ya sé.</span><br><br>
      <span class="gold">好了</span> means "done!" or "enough, stop it", and in the first meaning, it can be preceded by the main verb. <span class="circle-word">兴</span> 好了 <span class="esp">Listo. Ya (terminé).</span> <span class="circle-word">雷</span> —作业写了没? —写好了 <span class="pinyin">—zuòyè xiě le méi? —xiě hǎole</span> <span class="esp">—Ya hizo la tarea? —Sí, ya.</span> <span class="circle-word">着</span> 饭做好了! <span class="pinyin">fàn zuò hǎole</span> <span class="esp">La comida ya está lista!</span> <span class="circle-word">石</span> 好了好了, 我知道了 <span class="pinyin">hǎole hǎole, wǒ zhīdào le</span> <span class="esp">Ya, ya, ya entendí.</span> <span class="circle-word">桃</span> 病好了 <span class="pinyin">bìng hǎole</span> <span class="esp">Ya me recuperé (de la enfermedad)</span><br>But it can be used similarly to 好啦 in all its senses, but more firmly/sharply.<br><br>
      <span class="gold">好啊</span> is a more enthusiastic way to say "sure!" (=hágale, de una)`,
      handwritten: `好 |&nbsp;好的 |&nbsp;好啦 |&nbsp;好吧 |&nbsp;好了 |&nbsp;好啊`,
      traditional: `好 | 好的 | 好啦 | 好吧 | 好了 | 好啊`,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E5%95%A6.png',
      'https://dragonmandarin.com/media/hanzi5-%E5%95%8A.png'
      ],
      links: [
      { char: '好的', url: 'https://forvo.com/search/%E5%A5%BD%E7%9A%84/' },
      { char: '好啦', url: 'https://forvo.com/search/%E5%A5%BD%E5%95%A6/zh/' },
      { char: '好啦', url: 'https://forvo.com/search/%E5%A5%BD%E5%95%A6/zh/' },
      { char: '生气', url: 'https://forvo.com/search/%E7%94%9F%E6%B0%94/' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `в том числе<br>
      и не только<br>
      среди прочих (more formal)<br>
      одной из многих<br>
      и прочее (at the end of a list)<br>
      и тому подобнее (at the end of a list)<br>
      <span class="star">☆</span> Одна из причин — в том числе (и) неспособность управлять.<span class="esp"> Una de las razones es, entre otras, la incapacidad de gobernar.</span> <span class="star">☦</span> Провал проекта объясняется, не только этим, но и некомпетентностью руководства/начальства.<span class="esp"> El fracaso del proyecto se explica, y no solamente, por la incompetencia de la dirección/administración.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `Administrative divisions:<br>
      - subdivisions <span class="esp">subregiones</span>: las subregiones de Antioquia son Urabá, Bajo Cauca, Magdalena Medio, Oriente, etc.<br>
      - county: there's possibly not an official administrative equivalent in Colombia, but inside the subdivisions in Antioquia, there are inner divisions called "zonas", which <u>might tentatively /ˈtɛntətɪvli/, and loosely be called counties in English, though the comparison only goes so far</u> (=<span class="esp">llega hasta cierto punto/tiene límites</span>), since they surely don't have the same administrative powers.<br>
      - rural district <span class="or">or</span> rural division <span class="esp">vereda</span><br>
      - municipality /mjuˌnɪsəˈpælɪti/ <span class="esp">municipio</span><br>
      - locality/borough/district <span class="esp">localidad</span>: <br>
      - rural settlement <span class="esp">asentamiento rural</span><br><br>
      <span class="baal">𖤐︎</span> Sometimes there is no exact equivalent for legal terms, due to different systems, and you need to use the Spanish, and then add a parenthetical /ˌpærənˈθetɪkəl/ note or a footnote. This is the only way to solve the indifference.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `наблюдаться <span class="esp">observarse, presentarse, experimentar</span><br>
      <span class="star">☆</span> Идент<span class="stress">и</span>чная ситуация может наблюдаться в других случаях. <span class="esp"> Se puede observar una situación idéntica en otros casos.</span> <span class="star">☦</span> У пожил<span class="stress">ы</span>х людей могут наблюдаться поб<span class="stress">о</span>чные эффекты.<span class="esp"> Los adultos mayores pueden experimentar efectos secundarios <span class="or">или</span> Se pueden observar efectos secundarios en adultos mayores.</span><br>
      <span class="star">☆</span> В регионе наблюдается рост безработицы.<span class="esp"> En la región se ha observado un crecimiento en el desempleo.</span><br>
      <span class="or">или</span><br>
      Регион пережил резкий рост населения. <span class="esp">...vivió un crecimiento acelerado de población.</span><br>
      <span class="or">или</span><br>
      Компания показала рост в 15%. <span class="esp">...mostró un crecimiento del 15%.</span><br>
      <span class="or">или</span><br>
      У нас в<span class="stress">ы</span>росли продажи. <span class="esp">Hemos tenido un crecimiento en las ventas.</span>`,
      inflection: `<span class="aspect">несов:</span> наблюдаться <span class="aspect">сов:</span> ?
      <span class="aspect">несов:</span> пережив<span class="stress">а</span>ть <span class="aspect">сов:</span> пережить
      <span class="aspect">несов:</span> выраст<span class="stress">а</span>ть <span class="aspect">сов:</span> в<span class="stress">ы</span>расти`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: 'наблюдаться', url: 'https://ru.wiktionary.org/wiki/%D0%BD%D0%B0%D0%B1%D0%BB%D1%8E%D0%B4%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      { char: 'пережить', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%B5%D1%80%D0%B5%D0%B6%D0%B8%D1%82%D1%8C' },
      { char: 'в<span class="stress">ы</span>расти', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D1%8B%D1%80%D0%B0%D1%81%D1%82%D0%B8' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `в<span class="stress">о</span>йско <span class="esp">tropa</span><br>
      <span class="star">☆</span> Армия разм<span class="stress">е</span>тит войск<span class="stress">а</span> в городе для защиты от потенциальных угроз.<span class="esp"> El ejército destinará tropas en el pueblo para protegerlo de posibles amenazas.</span> <span class="star">☦</span> Командиры разм<span class="stress">е</span>тят войска в удалённых районах для поддержания оборин<span class="stress">и</span>тельных позиций.<span class="esp"> Los comandantes destinarán tropas en áreas remotas para mantener una posición defensiva.</span>`,
      inflection: `<span class="aspect">несов:</span> размеч<span class="stress">а</span>ть <span class="aspect">сов:</span> разм<span class="stress">е</span>тить`,
      russianLinks: [
      { char: 'войско', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D0%BE%D0%B9%D1%81%D0%BA%D0%BE' },
      { char: 'разметить', url: 'https://ru.wiktionary.org/wiki/%D1%80%D0%B0%D0%B7%D0%BC%D0%B5%D1%82%D0%B8%D1%82%D1%8C' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `крепкие алкогольные/спиртные напитки <span class="esp">bebidas alcohólicas fuertes</span>`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `перенос<span class="stress">и</span>ть/вынос<span class="stress">и</span>ть <span class="esp">tolerar, soportar, aguantar</span><br>
      <span class="star">☆</span> Я не перенош<span class="stress-y">у</span>/вынош<span class="stress-y">у</span> жару.<span class="esp"> Yo no soporto el calor.</span> <span class="star">☦</span> Не выношу эту боль.<span class="esp"> No aguanto este dolor.</span> <span class="star">☆</span> Я не переношу этот шум.<span class="esp"> No aguanto ese ruido.</span> <span class="star">☦</span> Он не вын<span class="stress">о</span>сит женских слёз.<span class="esp"> No soporta las lágrimas de una mujer.</span> <span class="star">☆</span> Не переношу молоко. У меня неперенос<span class="stress">и</span>мость лактозы.<span class="esp"> La leche me cae mal. Tengo intolerancia a la lactosa.</span><br>
      <span class="sickle">☭</span> When using переносить, one can add плохо or хорошо, not with выносить. For example, "Я плохо переношу жару", or "Я хорошо переношу жару, но плохо переношу холод." <span class="star">☆</span> Плохо переношу перелёты.<span class="esp"> No cae bien volar.</span><br>
      <span class="sickle">☭</span> It can also be used reflexively, but it's probably less common <span class="star">☆</span> Крепкие спиртные напитки мне переносятся легче.<span class="esp"> Los licores fuertes los tolero más fácilmente.</span>`,
      inflection: `<span class="aspect">несов:</span> перенос<span class="stress">и</span>ть <span class="aspect">сов:</span> перенести
      <span class="aspect">несов:</span> вынос<span class="stress">и</span>ть <span class="aspect">сов:</span> вынести`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: 'переносить', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%B5%D1%80%D0%B5%D0%BD%D0%BE%D1%81%D0%B8%D1%82%D1%8C' },
      { char: 'выносить (scroll further down to the second meaning)', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D1%8B%D0%BD%D0%BE%D1%81%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `I have never heard anyone in the US use the word "hamlet" <u>for anything other than</u> the theatrical production`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">(can) only go so far</span> ☜ <span class="esp">ir hasta cierto punto, tener un límite, no ser suficiente por sí solo</span><br>
      <span class="baal">𖤐︎</span> It can be used literally or figuratively. <span class="skull">☠︎︎</span> <span class="example">Your old car will only go so far before it breaks down.</span> (literal sense) <span class="skull">☠︎︎</span> <span class="example">Hard work is important, but it can only go so far. Sometimes, you need luck or connections to succeed.</span> <span class="skull">☠︎︎</span> <span class="example">Education can take you far, but it can only go so far in terms of securing a job. Practical experience and networking are also crucial.</span><br><br>
      <span class="baal">𖤐︎</span> Other similar expressions are:<br>
      - can only do so much<br>
      - can only take you so far<br>
      - but that's as far as it goes<br>
      <span class="skull">☠︎︎</span> <span class="example">When it comes to reaching your goals in life, having a college degree only takes you so far.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">It's picking up</span> ☜ <span class="esp">Se está reactivando / Se está poniendo bueno.</span><br>
      It means when a business is doing well, especially if it wasn't before, so you would say my business is picking up well or doing better, thus making more money and is more stable.<br>
      <span class="skull">☠︎︎</span> <span class="example">Sales are slow now, but business usually picks up in the spring.</span> <span class="skull">☠︎︎</span> <span class="example">—How is it going right now in the city? —Good. Busy. It picked up. They're doubling offices now. —Offices are filling back up a bit? —Yeah.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `It changed <u>from when</u> we were younger. (=things are very different now compared to how they were before)`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">roam out</span> ☜ <span class="esp">callejear; deambular, vagar</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I don't let my kids out too much, like, roaming out. But they get to do certain things. We do things, but I don't let them hang out with all the knuckleheads (=<span class="esp">güevones</span>) around the neighborhood.</span><br><br>
      <span class="baal">𖤐︎</span> "knucklehead" is used to call someone "stupid" but in a silly/inoffensive way. Its exact meaning is someone that does things without thinking about the consequences. If you saw someone try to perform a stunt or trick because it looks cool without considering if it might be dangerous, you might call them a knucklehead. It's not as harsh as "stupid", but still, it's not as soft as "silly" or "goofy". Close translations may be "güevón, atembado".<br><br>
      <span class="baal">𖤐︎</span> "roam" can be used in everyday examples, like "I roamed around the hotel" (=estuve andando por el hotel).`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `всякий <span class="esp">todo tipo de</span> (=close to разный)<span class="esp">; puro/pura; cada</span> (=close to каждый)<br>
      <span class="star">☆</span> От всяких кокт<span class="stress">е</span>йлей (м. коктейль), от вина, пива мне плохо очень потом. <span class="esp">Todo tipo de cócteles, el vino y la cerveza me hacen sentir muy mal después.</span> <span class="star">☦</span> На прил<span class="stress">а</span>вке были разл<span class="stress">о</span>жены всякие товары. <span class="esp">Había todo tipo de mercancías dispuestas sobre el mostrador.</span> <span class="star">☆</span> Ходят тут всякие. <span class="esp"> Por aquí deambula gente de todo tipo. </span> <span class="star">☦</span> Пусть всякий/каждый, кто умеет плавать, возьмёт себе п<span class="stress">а</span>лку. <span class="esp">Todo aquel que sepa nadar, que coja un palo.</span> (Here "пусть всякий возьмёт..." doesn't work without a specific attribute "кто умеет плавать", but "пусть каждый возьмёт" works) <span class="star">☆</span> Я совершал всякие пост<span class="stress-y">у</span>пки. (singular is пост<span class="stress-y">у</span>пок) <span class="esp">He cometido todo tipo de actos.</span> <span class="star">☦</span> Всякий труд почётен. <span class="esp">Todo trabajo es honrado/digno.</span>`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `подчеркнуть <span class="esp">subrayar, destacar, recalcar, resaltar</span><br>
      <span class="star">☆</span> Мы с тобой много раз обсуждали. Я лишь только подчеркн<span class="stress-y">у</span>, что...<span class="esp"> Ya lo hemos discutido contigo varias veces. Solo destacar que...</span> <span class="star">☦</span> В своей статье он стремился подчеркнуть необходимость голосование на выборах. <span class="esp">En su artículo, buscó resaltar la necesidad de votar en las elecciones.</span>`,
      inflection: `<span class="aspect">несов:</span> подчёркивать <span class="aspect">сов:</span> подчеркнуть`,
      russianLinks: [
      { char: 'подчеркнуть', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%B4%D1%87%D0%B5%D1%80%D0%BA%D0%BD%D1%83%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `раст<span class="stress">и</span> <span class="esp">crecer</span><br>
      <span class="star">☆</span> Он рос в США многие годы зад<span class="stress">о</span>лго до прибытия в Россию. <span class="esp">Creció en EE.UU. durante muchos años, mucho antes de llegar a Rusia.</span> <span class="star">☦</span> Ты быстро растёшь. <span class="esp">Estás creciendo muy rápido.</span> <span class="star">☆</span> Ананасы раст<span class="stress-y">у</span>т за границей. <span class="esp">Las piñas crecen en otros países (fuera de Rusia).</span> <span class="star">☦</span> Расти по карьерной лестнице. <span class="esp">Ascender en la escala profesional.</span> <span class="star">☆</span> Стоимость жизни за один год в<span class="stress">ы</span>росла на 2,3 процента. <span class="esp">Tras un año, el costo de vida aumentó un 2,3%.</span>`,
      inflection: `<span class="aspect">несов:</span> расти <span class="aspect">сов:</span> в<span class="stress">ы</span>расти`,
      russianLinks: [
      { char: 'расти', url: 'https://ru.wiktionary.org/wiki/%D1%80%D0%B0%D1%81%D1%82%D0%B8' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `зад<span class="stress">о</span>лго до <span class="esp">mucho antes</span><br>
      <span class="star">☆</span> Задолго до знакомства. <span class="esp">Mucho antes de conocernos.</span> <span class="star">☦</span> Этот дом сто<span class="stress">я</span>л здесь задолго до моего рождения. <span class="esp">Esta casa ya estaba mucho antes de yo nacer.</span><br>
      <span class="sickle">☭</span> To mean "mucho después", say "намного позже" or "долгое время после..." <span class="star">☆</span> Часто люди обращаются с заявлением намного позже. <span class="esp">La gente normalmente denuncia mucho tiempo después.</span> <span class="star">☦</span> Эти изменения могут длиться долгое время после непосредсвенного воздействия. <span class="esp">Estos cambios pueden durar mucho tiempo después de los efectos inmediatos.</span>`,
      inflection: `<span class="aspect">несов:</span> стоять <span class="aspect">сов:</span> постоять
      <span class="aspect">несов:</span> обращ<span class="stress">а</span>ться <span class="aspect">сов:</span> обрат<span class="stress">и</span>ться`,
      russianLinks: [
      { char: 'стоять', url: 'https://ru.wiktionary.org/wiki/%D1%81%D1%82%D0%BE%D1%8F%D1%82%D1%8C' },
      { char: 'обращаться', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D0%B1%D1%80%D0%B0%D1%89%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">hook up</span> ☜ <span class="esp">conectar, enganchar</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Go hook up the trailer to the truck.</span> <span class="skull">☠︎︎</span> <span class="example">Let's hook up the PlayStation to the TV.</span> <span class="skull">☠︎︎</span> <span class="example">Between 9am and 12m, they will be here to hook up the Internet.</span> <span class="skull">☠︎︎</span> <span class="example">There mic wasn't wired, but it still hooked up to the speakers remotely.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `Sorry for the late notice.<br>
      <span class="or">or</span><br>
      Sorry for letting you know so last minute.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `An aware/awakened/watchful/vigilant/alert society/people. <span class="esp">Un pueblo despierto.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">get popped</span> ☜ <span class="esp">ser arrestado; que le den bala</span><br>
      <span class="skull">☠︎︎</span> <span class="example">There was a 13-year-old over there one time. He was wheeling, and I told him, "Oh wheelie your bike, wheelie!" He said, "you wanna get popped?" The little kid had a gun on him. I was like "holy shit, where's his parents?"</span> <span class="skull">☠︎︎</span> <span class="example">He got popped for speeding (=taken into legal custody).</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `He talked pretty much <u>the whole way</u> <span class="esp">Habló todo el camino/trayecto.</span><br>
      It rained the whole way.
      It was just pimps and hoes, pretty much just the whole way.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `облад<span class="stress">а</span>ть <span class="esp">tener, poseer, contar con, disponer de, ser dueño de</span><br>
      <span class="star">☆</span> Она обладает з<span class="stress">а</span>мком за 10 миллионов долларов. <span class="esp">Es dueña de una mansión valorada en 10 millones de dólares.</span> <span class="star">☦</span> В принципе по закону премьер-министр не может обладать двойн<span class="stress">ы</span>м гражданством. <span class="esp">...no puede contar con/poseer doble nacionalidad.</span> <span class="star">☆</span> Они обладают трем<span class="stress">я</span> скакун<span class="stress">а</span>ми. (м. скак<span class="stress-y">у</span>н) <span class="esp">Tienen tres caballos árabes.</span> <span class="star">☦</span> ...обладает такими качествами, как... <span class="esp">...posee cualidades como...</span> <span class="star">☆</span> Она обладает талантом рисования. <span class="esp">Ella posee un talento para dibujar.</span> <span class="star">☦</span> Он обладает премией Оскар. <span class="esp">Cuenta con un premio Oscar.</span> <span class="star">☆</span> Руководитель должен обладать лидерскими качествами. <span class="esp">Un jefe debe tener cualidades de liderazgo.</span> <span class="star">☦</span> Модели обязаны обладать соответствующей фигурой и внешностью. <span class="esp">Una modelo debe contar con una figura correspondiente/adecuada y un físico.</span> <span class="star">☆</span> Магнит обладает способностью прит<span class="stress">я</span>гивать металлические предметы. <span class="esp">Un imán tiene la propiedad de atraer objetos metálicos.</span> <span class="star">☦</span> Обладать чувством ответственности/юмора/такта/прекрасного/языка/слова... <span class="esp">Tener/Poseer el sentido de responsabilidad/humor/tacto/belleza/lenguaje/palabra...</span> <span class="star">☆</span> Обадать чувством собственного достоинства. <span class="esp">Tener autoestima / dignidad propia.</span> <span class="star">☦</span> Обладать женщиной. (=в сексуальном плане) <span class="esp">Hacer a una mujer suyo(?)</span>`,
      inflection: `<span class="aspect">несов:</span> обладать
      <span class="aspect">несов:</span> прит<span class="stress">я</span>гивать <span class="aspect">сов:</span> притян<span class="stress-y">у</span>ть`,
      russianLinks: [
      { char: 'обладать', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D0%B1%D0%BB%D0%B0%D0%B4%D0%B0%D1%82%D1%8C' },
      { char: 'притягивать', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%B8%D1%82%D1%8F%D0%B3%D0%B8%D0%B2%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `идут сп<span class="stress">о</span>ры о... <span class="esp">hay discusiones sobre...</span><br><span class="star">☆</span> На протяж<span class="stress">е</span>ние десятилетий идут споры о способности северокорейского пром<span class="stress">ы</span>шленности нал<span class="stress">а</span>дить регулярный процесс обогащения урана и производства оружейного плутония. <span class="esp">Desde hace décadas hay discusiones sobre la capacidad de la industria norcoreana de mantener un proceso estable de enriquecimiento de uranio y producción de plutonio para sus armas.</span>`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `двойн<span class="stress">о</span>й <span class="esp">doble</span><br>
      <span class="star">☆</span> Двойная порция еды. <span class="esp">Doble porción de comida.</span> <span class="star">☦</span> Двойная доза лекарства. <span class="esp">Doble dosis.</span> <span class="star">☆</span> Двойные окна <span class="esp">Doble ventanal</span> <span class="star">☦</span> Двойное нажатие кл<span class="stress">а</span>виши <span class="esp">Doble clic</span> <span class="star">☆</span> Он ведёт двойную жизнь (=обманывает партнёра может быть). <span class="esp">Lleva una doble vida.</span> <span class="star">☦</span> двойной подбор<span class="stress">о</span>док <span class="esp">papada</span> <span class="star">☆</span> двойное гражданство <span class="esp">doble nacionalidad</span>`,
      inflection: `<span class="aspect">ж:</span> клавиша`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `по закону <span class="esp">por ley</span><br>
      <span class="star">☆</span> В принципе по закону премьер-министр не может облад<span class="stress">а</span>ть двойным гражданством. <span class="esp">...no puede contar con/poseer doble nacionalidad.</span>`,
      inflection: `<span class="aspect">несов:</span> обладать`,
      russianLinks: [
      { char: 'обладать', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D0%B1%D0%BB%D0%B0%D0%B4%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `самооблад<span class="stress">а</span>ние/самоконтроль <span class="esp">autocontrol, calma, compostura</span><br>
      Совосочетания:<br>
      -терять самообладание/самоконтроль <span class="esp">perder...</span><br>
      -прояв<span class="stress">и</span>ть самообладание/самоконтроль <span class="esp">mostrar...</span><br>
      -сохранять самообладание/самоконтроль <span class="esp">guardar...</span><br>
      -обрест<span class="stress">и</span> самообладание/самоконтроль <span class="esp">recobrar/recuperar...</span> (книж.)<br>
      -развив<span class="stress">а</span>ть самообладание/самоконтроль <span class="esp">desarrollar...</span>`,
      inflection: `<span class="aspect">несов:</span> терять <span class="aspect">сов:</span> потерять
      <span class="aspect">несов:</span> обрет<span class="stress">а</span>ть <span class="aspect">сов:</span> обрест<span class="stress">и</span>
      <span class="aspect">несов:</span> развив<span class="stress">а</span>ть <span class="aspect">сов:</span> разв<span class="stress">и</span>ть`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `пренебреж<span class="stress">е</span>ние <span class="esp">negligencia, desprecio, desdén</span>`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `тихая г<span class="stress">а</span>вань <span class="esp">puerto seguro, oasis de tranquilidad, refugio tranquilo</span><br>
      Спокойное для работы, жизни, и т. п. место`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `укрыть <span class="esp">tapar (=cubrir con algo)</span>, -ся <span class="esp">refugiarse; protegerse (de)</span>
      скрыть <span class="esp">tapar (=la verdad); esconder; encubrir</span><br>
      <span class="star">☆</span> Я уверен, что когда закончтися его политическая карьера, он беж<span class="stress">и</span>т в США. Укр<span class="stress">о</span>ется там или его там будут укрывать. <span class="esp">Estoy seguro que cuando se termine su carrera política, se va a ir corriendo a EE.UU. Se va a refugiar allá, o lo van a refugiar.</span> <span class="star">☦</span> Укрыться одеялом. <span class="esp">Taparse con la cobija.</span> <span class="star">☆</span> Коррумп<span class="stress">и</span>рованные чин<span class="stress">о</span>вники скрыли ул<span class="stress">и</span>ки (ж. ул<span class="stress">и</span>ка) от следствия. <span class="esp">Funcionarios corruptos escubrieron las pruebas de la investigación.</span> <span class="star">☦</span> Скрыть правду. ("укрыть" здесь не говорят) <span class="esp">Esconder/Tapar la verdad.</span> <span class="star">☆</span> Я скрываю, что я смотрю мультики. <span class="esp">Yo oculto que veo caricaturas.</span> <span class="star">☦</span> Укрылся пл<span class="stress">е</span>дом. (м. плед - see image below) <span class="esp">Me tapé con un mantel.</span>`,
      inflection: `<span class="aspect">несов:</span> укрыв<span class="stress">а</span>ть <span class="aspect">сов:</span> укр<span class="stress">ы</span>ть
      <span class="aspect">несов:</span> скрыв<span class="stress">а</span>ться <span class="aspect">сов:</span> скрыть
      <span class="aspect">двувидовой:</span> беж<span class="stress">а</span>ть`,
      russianImages: [
      'https://s22221.cdn.ngenix.net/media/catalog/product/cache/1/small_image/750x1000/1d22751c11b9015277302b488490e858/t/g/tgs860398-031025-00.jpg.webp',
      ],
      russianLinks: [
      { char: 'укрывать', url: 'https://ru.wiktionary.org/wiki/%D1%83%D0%BA%D1%80%D1%8B%D0%B2%D0%B0%D1%82%D1%8C' },
      { char: 'скрывать', url: 'https://ru.wiktionary.org/wiki/%D1%81%D0%BA%D1%80%D1%8B%D0%B2%D0%B0%D1%82%D1%8C' },
      { char: 'бежать', url: 'https://ru.wiktionary.org/wiki/%D0%B1%D0%B5%D0%B6%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: `播客<br>
      bōkè<br>
      <span class="esp">podcast</span><br><br>
      The pronunciation of 播 bō sounds like "buo" with a subtle "u". <span class="circle-word">直</span> 昨天晚上洗衣服的时候, 我找到一个讲足球的播客 <span class="pinyin">zuótiān wǎngshang xǐ yīfu deshíhou, wǒ zhǎodào yī gè jiǎng zúqiú de bōkè</span> <span class="esp">Anoche mientras labava la ropa encontré un podcast donde hablan de fútbol.</span> <span class="unpack">⟨WHERE</span> 洗 wash; 的时候 when/while; 讲 speak/talk about; 足球 football<span class="unpack">⟩</span>`,
      handwritten: `播客`,
      traditional: `播客`,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E6%92%AD.png',
      'https://dragonmandarin.com/media/hanzi5-%E7%90%83.png'
      ],
      links: [
      { char: '播客', url: 'https://forvo.com/search/%E6%92%AD%E5%AE%A2/' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `聊<br>
      liáo<br>
      <span class="esp">hablar, conversar</span><br><br>
      <span class="circle-word">梅</span> —今天我们聊什么? —要聊, 呃, 你喜不喜欢自己 <span class="pinyin">—jīntiān wǒmen liáo shénme? —yào liáo, è, nǐ xǐ bù xǐhuān zìjǐ</span> <span class="esp">—Hoy de qué vamos a hablar? —Vamos a hablar de, eeeh, de si te quieres a ti mismo.</span>`,
      handwritten: `聊`,
      traditional: `聊`,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E8%81%8A.png',
      'https://dragonmandarin.com/media/hanzi5-%E7%90%83.png'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="esp">retomar =</span><br>
      resume work, a conversation, your studies...<br>
      <span class="or">or</span><br>
      get back to work, the topic, what we were talking about...<br>
      <span class="or">or</span><br>
      pick up a project again, my exercise routine again, the guitar again...<br>
      <span class="or">or</span><br>
      regain / take back the initiative...`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">pull under</span> ☜ <span class="esp">hundir</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The tide pulled the young girl under and she drowned.</span> <span class="skull">☠︎︎</span> <span class="example">The waves pulled me under.</span> <span class="skull">☠︎︎</span> <span class="example">Be careful near the deep end (=<span class="esp">el lado más hondo de la piscina</span>) so the current doesn't pull you under.</span> <span class="skull">☠︎︎</span> <span class="example">The heavy mud began to pull my boot under.</span> span class="skull">☠︎︎</span> <span class="example">I forgot to pay my car bill, and this expenses are really pulling me under.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `Вот как..., вот так... <span class="esp">Así como..., (también)...</span>
      <span class="star">☆</span> Вот как Россия укрывает Башара Асада и Януковича, вот так США будут укрывать Нетаньяху. <span class="esp">Así como Rusia le da refugio a Bashar al-Asad, (así también) EE.UU. va a refugiar a Netanyahu.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `<span class="esp">domingo =</span><br>
      星期天 <span class="pinyin">xīngqītiān</span> (conversational)<br>
      星期日 <span class="pinyin">xīngqīrì</span> (slightly more formal and can sound weird if you say it aloud)<br>
      周日 <span class="pinyin">zhōurì</span> (formal, official announcements)<br>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E6%9C%9F.png',
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `有时候 <span class="or">or</span> 偶尔<br>
      yǒushíhou ǒuěr<br>
      <span class="esp">a veces</span><br><br>
      In normal speech, Chinese would use 有时候 or 偶尔, whichever comes to mind first, and there's not really a difference in meaning in practical terms, even though 偶尔 fits "de vez en cuando" to highlight something is done with less frequency than just "sometimes", but it's perfectly interchangeable with 有时候. The shorter form 有时 is also used, only it sounds a bit more formal.<br>
      <span class="circle-word">末</span> 你经常去看电影吗? —不, 只是偶尔才去.<span class="pinyin">—nǐ jīngcháng qù kàn diànyǐng ma? —bù, zhǐshì ǒuěr cái qù</span> <span class="esp">—Ud. va al cine a menudo/con frecuencia? —No, de vez en cuando / a veces.</span> <span class="unpack">⟨WHERE</span> 经常 often, 电影 movie; 只是 only; 才 means literally "only then" (but in this example, it adds more restriction in the frequency, like even "more rarely")<span class="unpack">⟩</span> <span class="circle-word">位</span> 有时候不喜欢 <span class="esp">Hay veces que no me gusta.</span>`,
      handwritten: `有时候 | 偶尔`,
      traditional: `有時候 | 偶爾`,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E5%80%99.png',
      'https://dragonmandarin.com/media/hanzi5-%E5%81%B6.png'
      ],
      links: [
      { char: '有时候', url: 'https://forvo.com/search/%E6%9C%89%E6%97%B6%E5%80%99/' },
      { char: '偶尔', url: 'https://forvo.com/search/%E5%81%B6%E5%B0%94/' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">poison drip</span> ☜ <span class="esp">veneno lento</span><br>
      A slow, continuous delivery of something harmful or toxic, such as constant negative words, toxic influence, or deceit.<br>
      <span class="skull">☠︎︎</span> <span class="example">—Why don't you ever <u>stand up to</u> your bitch wife (=<span class="esp">cuándo se le va a parar a...</span>) when she puts you down? —Well, maybe she's right most of the times. —You are so being poison dripped my friend.</span> <span class="skull">☠︎︎</span> [on Sam Altman's quote on AI] <span class="example">We've been on a very slow poison drip in our IV (=intravenous /ɪntrəˈvinəs/ ) for the past 4 decades... Now this shit is an average Tuesday.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">lay person/people</span> ☜ <span class="usage">(slightly formal)</span> <span class="esp">gente del común e inexperta</span><br>
      Other possibilities:<br>
      the general public, regular people/folks, ordinary people (common)<br>
      <span class="skull">☠︎︎</span> <span class="example">They, him and his cohort are doing this: Hegelian dialect, confuse the lay people, then have them weed each other out (=<span class="esp">depurar, eliminar, filtrar</span>), and drop the reproduction rate.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">shortfall (in/of)</span> ☜ <span class="esp">déficit (en)</span><br>
      The gap or difference between what you have and what you actually need.<br>
      <span class="skull">☠︎︎</span> <span class="example">Critical <u>population drops below replacement</u>, and then it's the 2nd or 3rd entry for AI to solve the shortfall.</span> <span class="skull">☠︎︎</span> <span class="example">The drought caused serious shortfalls in the food supply.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">shooting fish in a barrel</span> ☜ <span class="esp">pan comido, papita pal loro</span><br>
      <span class="skull">☠︎︎</span> <span class="example">For a hacker, <u>breaking into</u> that system was like shooting fish in a barrel.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">weed out</span> ☜ <span class="esp">filtrar, eliminar, descartar, depurar</span><br>
      To remove or get rid of unwanted, inferior, or unqualified people or things from a group.<br>
      <span class="skull">☠︎︎</span> <span class="example">The company weeded out the underperformers.</span> <span class="skull">☠︎︎</span> <span class="example">The coach weeded out the players who weren't committed.</span> <span class="skull">☠︎︎</span> <span class="example">We need to weed out the errors in the report.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">dystopian</span> ☜ <span class="esp">distópico</span><br>
      It describes and imaginary society in which there is a lot of suffering and injustice, and where people lead (=<span class="esp">llevar una vida</span>) dehumanized, fearful lives.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `How to pronounce "route"? No standard version, so people pronounce whichever way it comes to them. Although there's a tendency to pronounce it like "stout" as a verb, and like "hoot" as a noun.`,
      englishLinks: [
      { char: 'U.S. dialects map', url: 'https://www.businessinsider.com/american-english-dialects-maps-2018-1#theres-a-ton-of-variation-in-how-people-pronounce-route-13' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">spare a thought for...</span> ☜ <span class="esp">pensar en, acordarse de...</span><br>
      <span class="skull">☠︎︎</span> <span class="example">You should spare a thought for those who are less fortunate.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `Sam Altman should <u>go the Kirk route</u>. <span class="esp">Sam Altman debería seguir el camino de [Charlie] Kirk.</span> (=someone should kill him)`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">drool at...</span> ☜ <span class="esp">babearse con...</span><br>
      You drool at a thought, an idea, a prospect of winning a prize...<br>
      <span class="skull">☠︎︎</span> <span class="example">He's not talking to us. He's talking to all the money hungry sociopaths that drool at the idea of being able to monetize literally everything.</span> <span class="skull">☠︎︎</span> <span class="example">Investors drool at the throught of high profits.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">brainrot</span> ☜ <span class="esp">basura en redes sociales que fritan el cerebro</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Does he intend to lobotomize  /ləˈbɑtəˌmaɪz/ everyone with brainrot so people rely on his product for "intelligence"?</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `власть <span class="esp">poder, gobierno<span>
      <span class="star">☆</span> Скорее всего он пок<span class="stress">и</span>нет Израиль после того, что потеряет власть. <span class="esp">Lo más seguro es que abandone Israel cuando pierda el poder.</span>`,
      inflection: `<span class="aspect">несов:</span> покид<span class="stress">а</span>ть <span class="aspect">сов:</span> пок<span class="stress">и</span>нуть`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `нам<span class="stress">е</span>рение (нейтрально) <span class="esp">intención</span><br>
      <span class="stress-y">у</span>мысел (часто негативно) <span class="esp">(mala) intención</span><br><br>
      <span class="sickle">☭</span> The declension of умысел in plural drops the letter "е":<br>
      <span class="stress-y">у</span>мыслы<br>
      <span class="stress-y">у</span>мыслов<br>
      <span class="stress-y">у</span>мыслам<br>
      <span class="stress-y">у</span>мыслами<br>
      <span class="stress-y">у</span>мыслах`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: 'склонение слова "умысел"', url: 'https://ru.wiktionary.org/wiki/%D1%83%D0%BC%D1%8B%D1%81%D0%B5%D0%BB' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `так вот <span class="esp">(bueno,) entonces...</span><br>
      Used to resume, conclude, introducing a main point...`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `отдельно, по отдельности <span class="esp">por separado</span><br>
      <span class="star">☆</span> Смотрите каждое слово по отдельности, чтоб не путаться. <span class="esp">Mira cada palabra por separado para que no te confundas</span>`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `перевоз<span class="stress">и</span>ть <span class="esp">trasladar/mover (en transporte)</span><br>
      <span class="star">☆</span> Он уже свою семью постепенно туда перев<span class="stress">о</span>зит. <span class="esp">Él ya poco a poco va traslandando su familia a allá.</span> <span class="star">☦</span> Перевезти мебель в квартиру. <span class="esp">Llevar un mueble al apartamento.</span>`,
      inflection: `<span class="aspect">несов:</span> перевоз<span class="stress">и</span>ть <span class="aspect">сов:</span> перевезт<span class="stress">и</span>`,
      russianLinks: [
      { char: 'перевозить', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%B5%D1%80%D0%B5%D0%B2%D0%BE%D0%B7%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `озаб<span class="stress">о</span>ченность (ж.) <span class="esp">preocupación</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `недв<span class="stress">и</span>жимость (ж.) <span class="esp">propiedad, bienes raíces, inmueble</span>
      <span class="star">☆</span> Инвестиции в недвижимость. <span class="esp">Invertir en propiedades.</span>`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `задаться вопросом <span class="esp">preguntarse</span><br>
      <span class="star">☆</span> И нужно задаться вопросом, а что стоит за этим всем? <span class="esp">Y uno se pregunta, ¿qué hay detrás de todo esto?</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `пребыв<span class="stress">а</span>ть (formal) <span class="esp">estar, encontrarse, residir</span><br>
      Находиться в каком-либо месте или состоянии.<br>
      <span class="star">☆</span> Я пребываю в состоянии эйфории. <span class="esp">Estoy/Me encuentro en un estado de euforia.</span> <span class="star">☦</span> Сэнсэй пребывает в медитации. <span class="esp">El senséi se encuentra/halla meditando.</span> <span class="star">☆</span> Долгое время я пребывал в нев<span class="stress">е</span>дении. <span class="esp">Por mucho tiempo me hallaba/estaba sumido en la ignorancia.</span> <span class="star">☦</span> Да пребудет с тобой сила. <span class="esp">Qué la fuerza te acompañe.</span> <span class="star">☆</span> Пребываю в шоке. <span class="esp">Estoy en shock.</span> <span class="star">☦</span> Наш ум может пребывать в другом пространственном измер<span class="stress">е</span>нии. <span class="esp">La mente podría alojarse/hallarse/residir/morar/encontrarse en otra dimensión espacial.</span> <span class="star">☆</span> Вы должны пребывать по адресу проп<span class="stress">и</span>ски. <span class="esp">Ud. debe residir en la dirección registrada.</span> <span class="star">☦</span> Я пребываю в Москве. <span class="esp">Resido en Moscú.</span>`,
      inflection: `<span class="aspect">несов:</span> пребыв<span class="stress">а</span>ть <span class="aspect">сов:</span> преб<span class="stress">ы</span>ть`,
      russianLinks: [
      { char: 'пребывать', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%B5%D0%B1%D1%8B%D0%B2%D0%B0%D1%82%D1%8C' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `м<span class="stress">е</span>тко <span class="esp">acertado, preciso, con acierto (dicho de una frase)<br>
      Точно в цель. Без промаха.<br>
      <span class="star">☆</span> Стрелять метко <span class="esp">Disparar preciso/con acierto.</span> <span class="star">☦</span> Метко сказал. Точно в<span class="stress">ы</span>разил смысль. <span class="esp">Lo dijo con todo el acierto. Expresó la idea con precisión.</span> <span class="star">☆</span> Он редго говорит, но метко (=почти никогда говорит, но когда говорит, всегда в точку.) <span class="star">☦</span> Босс редко критикует сотрудников, но когда делает это, то всегда в ситуациях, когда это необходимо.<br><br>
      <span class="sickle">☭</span> There's the fixed expression "Пью редко, но метко" meaning "I rarely drink, but when I do, I mean business = Tomo muy de vez en cuando, pero cuando tomo, tomo bastante."`,
      inflection: `<span class="aspect">несов:</span> выраж<span class="stress">а</span>ть <span class="aspect">сов:</span> в<span class="stress">ы</span>разить`,
      russianLinks: [
      { char: 'выразить', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D1%8B%D1%80%D0%B0%D0%B7%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `в основном только <span class="or">или просто</span> в основном (also used in conversation) <span class="esp">sobretodo, en su mayoría</span>
      <span class="star">☆</span> Я обычно тоже вино пью, в последнее время Киндзмараули в основном только. <span class="esp">Normalmente también tomo vino, últimamente Kindzmarauli sobretodo.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `доход<span class="stress">и</span>ть <span class="esp">llegar</span><br>
      <span class="star">☆</span> То есть доходит до вас? <span class="or">или</span> Это к вам туда доходит? <span class="esp">Pero entonces [nombre de producto] llega hasta donde usted?</span>`,
      inflection: `<span class="aspect">несов:</span> доход<span class="stress">и</span>ть <span class="aspect">сов:</span> дойти`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: 'доходить', url: 'https://ru.wiktionary.org/wiki/%D0%B4%D0%BE%D1%85%D0%BE%D0%B4%D0%B8%D1%82%D1%8C' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `是不是<br>
      <span class="esp">no?</span><br><br>
      Can be placed after a statement as a tag question "isn't it?", or in the middle of a question for a yes/no question with the verb 是 <span class="circle-word">洁</span> —她是不是你的女朋友? —不是 <span class="pinyin">—tā shì bù shì nǐ de nüpéngyou? —bù shì</span> <span class="esp">—Ella es su novia? —No.</span> <span class="circle-word">寿</span> 她很美丽, 是不是? <span class="pinyin">tā hǎo měilì, shì bù shì?</span> <span class="esp">Ella es linda. No?</span>`,
      handwritten: `是不是`,
      traditional: `是不是`,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E7%BE%8E.png',
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `觉得 vs. 想<br>
      <span class="esp">creo que, pienso que, siento que, creería que...</span><br><br>
      <span class="gold">觉得</span> when you are giving an opinion, how you feel about a topic/situation. <span class="circle-word">秋</span> 我觉得这是一个很重要的话题 <span class="pinyin">wǒ juéde zhè shì yī gè hěn zhòngyào de huàtí</span> <span class="esp">Pienso/Creo que es un tema muy importante.</span> <span class="circle-word">僧</span> 我觉得中文其实没有那么难 <span class="pinyin">wǒ juéde zhōngwén qíshí méi yǒu nàme nán</span> <span class="esp">Pienso/Creo que el chino no es tan difícil, la verdad</span> <span class="unpack">⟨WHERE</span> 其实 actually; 难 difficult/difficulty<span class="unpack">⟩</span> <span class="circle-word">洪</span> 我想今天不会来 <span class="pinyin">wǒ xiǎng jīntiān bù huì lái</span> <span class="esp">No creo que él vaya a venir hoy.</span><br><br>
      <span class="gold">想</span> is completely interchangeable with 觉得, althought some might tend to use 想 for predictions, while they tend to default to 觉得 for expressing opinions. 想 conveys more the act of thinking (more cerebral thinking). On the other hand, it also expresses a wish or desire. <span class="circle-word">铁</span> 让我想想吧 <span class="pinyin">ràng wǒ xiǎngxiǎng ba</span> <span class="esp">Déjeme yo lo pienso.</span> <span class="circle-word">烂</span> 我想试一试 <span class="pinyin">wǒ xiǎng shìyīshì</span> <span class="esp">Quiero/Quisiera intentarlo.</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `лиш<span class="stress">и</span>ться <span class="esp">perder, perderse (algo), quedarse sin</span><br>
      <span class="star">☆</span> Я лишился гарантии. <span class="esp">Me perdí la garantía.</span> (de un producto) <span class="star">☦</span> В итоге может лишиться одной или даже об<span class="stress">е</span>их работ. <span class="esp">Al final puede quedarse sin uno o incluso sin los dos trabajos.</span><br><br>
      <span class="sickle">☭</span> According to Викисловарь, there's another acceptable declension for обе in conversation. See link above.`,
      inflection: `<span class="aspect">несов:</span> лиш<span class="stress">а</span>ться <span class="aspect">сов:</span> лиш<span class="stress">и</span>ться
      <span class="aspect">м/с:</span> <span class="stress">о</span>ба <span class="aspect">ж:</span> <span class="stress">о</span>бе`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: 'лишиться', url: 'https://ru.wiktionary.org/wiki/%D0%BB%D0%B8%D1%88%D0%B8%D1%82%D1%8C%D1%81%D1%8F' },
      { char: 'оба/обе', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D0%B1%D0%B0' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `до фиг<span class="stress">а</span> (разг.) <span class="esp">un montón</span><br>
      When used with a verb, it goes into third person singular. Like in English "A ton of people <u>is</u> coming".<br>
      <span class="star">☆</span> Там до фига дос<span class="stress">о</span>к вал<span class="stress">я</span>ется. <span class="esp">Allá hay un mero montón de tablas ahí tiradas.</span> <span class="star">☦</span> У него денег до фига. <span class="esp">Está tapado en plata.</span> <span class="star">☆</span> Есть типа до фига разных инструментов/т<span class="stress">е</span>хник для создания эффекта старения. У кого-нибудь есть советы, какие из них лучше всего подходят для каких примен<span class="stress">е</span>ний? <span class="esp">Hay como un sinfín de herramientas/técnicas differentes para crear un effecto de envejecimiento. Alguien tiene algún consejo sobre cuáles son mejores para qué usos/aplicaciones?</span>`,
      inflection: `<span class="aspect">несов:</span> вал<span class="stress">я</span>ться <span class="aspect">сов:</span> none?`,
      russianLinks: [
      { char: 'валяться', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D0%B0%D0%BB%D1%8F%D1%82%D1%8C%D1%81%D1%8F' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `那<br>
      <span class="pinyin">nà</span><br>
      <span class="esp">entonces...</span><br><br>
      <span class="circle-word">牢</span> 那我想聊这个话题 <span class="pinyin">nà wǒ xiǎng liáo zhè gè huà tí</span> <span class="esp">Entonces quisiera hablar de este tema.</span>`,
      handwritten: `那`,
      traditional: `那`,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },    
    {
      chinese: `视频 <span class="pinyin">shìpín</span> <span class="esp">video</span><br><br>
      <span class="circle-word">洞</span> 是因为昨天我看了一个视频 <span class="pinyin">shì yīnwèi zuótiān wǒ kàn le yī gè shìpín</span> <span class="esp">Es porque ayer vi un video.</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `然后 <span class="pinyin">ránhòu</span> <span class="esp">y (entonces)</span><br><br>
      <span class="circle-word">凹</span> 昨天我看了一个视频， 然后在这个视频里，有一个人在聊足球 <span class="pinyin">zuótiān wǒ kàn le yī gè shìpín, ránhòu zài zhè gè shìpín lǐ, yǒu yī gè rén zài liáo zúqiú</span> <span class="esp">Ayer vi un video, y en ese video había un man hablando de fútbol.</span> <span class="circle-word">摩</span> 他们就要告诉我一个数字, 然后我把这个题目抽出来给大家念一下题目是什么 <span class="pinyin">tāmen jiùyào gàosu wǒ yī gè shùzì, ránhòu wǒ bǎ zhè gè tímù chōuchū lái gěi dàjiā niàn yīxià tímù shì shénme</span> <span class="esp">Ellos ya me van a decir un número, y (entonces) yo saco la pregunta para todos, y les leo lo que dice la pregunta.</span> <span class="unpack">⟨WHERE</span> 就要 about to do/going to; 题目 subject/title/topic; 抽出 take out; 念 read aloud; 一下 (after a verb) give it a go<span class="unpack">⟩</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">seedy</span> ☜ <span class="usage">(common for places, but uncommon for people)</span> <span class="esp">de dudosa reputación, moridero, una olla, antro, de mala muerte</span><br>
      A seedy place is a dangerous place where illegal things may happen.<br>
      <span class="skull">☠︎︎</span> <span class="example">The side of town across from the train tracks is seedy.</span> <span class="skull">☠︎︎</span> <span class="example">This place was known for being seedy, but now it's safe for children of all ages.</span> <span class="skull">☠︎︎</span> <span class="example">He stayed in a seedy hotel.</span> <span class="esp">Se quedó en un hotelucho.</span> <span class="skull">☠︎︎</span> He got involved in a seedy business.</span> <span class="esp">Se metió en un negocio turbio.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `I remember my dad had my hands, and he was, like, <u>running me through the street</u>, 'cause it was sketchy <u>in those times</u>. <span class="esp">Recuerdo que mi papá me sostenía de la mano, corriendo la calle, porque era bastante peligroso en esos tiempos.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<u>As far as life</u> down here, I mean, it's really come back. <span class="esp">Lo que es la vida acá, ha mejorado muchísimo.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">take the temperature of</span> ☜ <span class="esp">medir el ambiente, tantear el terreno</span><br>
      <span class="skull">☠︎︎</span> <span class="example">If we're gonna take the temperature of the amount of tourists here, well, I'm seeing a lot of people. I'm surprised with this heat. The thought people would not be out, you know.</span> <span class="skull">☠︎︎</span> <span class="example">The poll is meant to take the temperature of public opinion.</span> <span class="skull">☠︎︎</span> <span class="example">He took the temperature of the team/room before making changes.</span> <span class="skull">☠︎︎</span> <span class="example">I wanted to take the temperature of the situation first.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `It's a hot one. <span class="esp">Hoy está haciendo calor.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">make what you will (of it/that) <span class="or">or</span> make of that what you will</span> ☜ <span class="esp">sacar sus propias conclusiones, ya verá ud. cómo lo interpreta, allá ud. lo que quiera pensar de eso, a saber</span><br>
      <span class="baal">𖤐︎</span> "make what of that what you will" is far more common or popular than the reversed structure according to Google Ngram.<br>
      <span class="skull">☠︎︎</span> <span class="example">I shared the facts with you, and you can make what you will of them.</span> <span class="skull">☠︎︎</span> <span class="example">—I had an argument with her yesterday. —Are you still upset with each other? —I don't know. She called me to ask if I had seen her yellow scarf. So, make of that what you will.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `пол<span class="stress">я</span>к (м.) / п<span class="stress">о</span>лька (ж.) <span class="esp">polaco/a</span>`,
      russianLinks: [
      { char: 'поляк', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%BB%D1%8F%D0%BA' },
      { char: 'полька', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%BB%D1%8C%D0%BA%D0%B0' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `русскояз<span class="stress">ы</span>чный<br>
      англоязычный<br>
      испаноязычный<br>
      китаязычный<br>
      арабоязычный`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `магаз<span class="stress">и</span>нчик (ласковое к магазин; кажется часто используется)<br>
      <span class="star">☆</span> Просто магазинчиков тут тоже, ну, достаточно хватает. <span class="esp">Es que por acá también hay bastantes tiendas.</span> <span class="star">☦</span> Тут полно всяких магазинчиков. <span class="esp">Por acá hay un montón de tiendas.</span>`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `собираться <span class="esp">ir a (hacer algo); reunirse</span><br>
      <span class="star">☆</span> Я собираюсь поехать в Турцию. <span class="esp">Voy a viajar a Turquía.</span> <span class="star">☦</span> Мафия вот у нас собирается постоянно. Две мафии у нас в Чикаго постоянно собираются. <span class="esp">Grupos de Mafia—aquí muchas veces se reúnen (para jugar Mafia). Aquí en Chicago hay dos grupos que se reúnen todas las veces.</span> <span class="star">☆</span> Активисты собрались возле п<span class="stress">а</span>мятника Пушкина. <span class="esp">Activistas se congregaron cerca del momumento a Pushkin.</span>`,
      inflection: `<span class="aspect">несов:</span> собираться <span class="aspect">сов:</span> собраться`,
      russianLinks: [
      { char: 'собираться', url: 'https://ru.wiktionary.org/wiki/%D1%81%D0%BE%D0%B1%D0%B8%D1%80%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `вед<span class="stress-y">у</span>щий <span class="esp">anfitrión, moderador</span><br>
      <span class="star">☆</span> А вот я был на прошлом матче, у нас там день рождения было у ведущего. <span class="esp">Y pues estuve en la última partida, y era el cumpeaños del anfitrión.</span>`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `каль<span class="stress">я</span>н <span class="esp">cachimba</span><br>
      <span class="star">☆</span> А вот я был на прошлом матче. Я туда привёз два кальяна, ещё третий был кальян у тренера. <span class="esp">Y pues estuve en el partido pasado. Llegué con/Llevé (=en el carro) dos cachimbas, y había tres en total con el del entrenador.</span> <span class="or">или</span> <span class="star">☦</span> Ну, короче, поиграли в Мафию, <u>поели</u> шашлык<span class="stress">и</span>, покурили каль<span class="stress">я</span>нчик.`,
      inflection: `<span class="aspect">несов:</span> привоз<span class="stress">и</span>ть <span class="aspect">сов:</span> привезт<span class="stress">и</span>`,
      russianImages: [
      'https://img.freepik.com/premium-photo/hookah-with-fume-on-dark_392895-21378.jpg',
      'https://'
      ],
      russianLinks: [
      { char: 'привезти', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%B8%D0%B2%D0%B5%D0%B7%D1%82%D0%B8' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `在... 里
      在 means more closely "at" without specifying if it's inside, under, above, or to a side. That's why 里 is added to mean "inside". When there's no verb in the sentence, 在 functions as a verb, hence it cannot be omitted. For example, 他在屋子里 <span class="pinyin">tā zài wūzi lǐ</span> <span class="esp">He's in the room.</span><br>
      在 can be omitted when you say where a thing takes place at the beginning of a sentence. For example, 屋里有一个人 <span class="esp">Dentro de la habitación hay un hombre.</span><br>
      (🧧 Also note how 屋 goes alone without 子, keeping the same meaning: room. Natives often drop 子 when 屋 is used as a location and when it's followed by 里.)<br>
      Anyway, keeping 在 will always be right.<br>
      里 is not used when talking about place names, like cities. For example, 他在北京工作 <span class="pinyin">tā zài běijīng gōngzuò</span> <span class="esp">He's working in Beijing.</span><br>
      NOTE: To say "He's there", both 他在那 and 他在那里 are correct. Ngram says the former is clearly more common.<br>
      A rule of thumb is if the location is already a place (city, room, bar, forest, etc.), 里 is optional. But if the location is an object (water, box, video, etc.), 里 is needed.`,
      handwritten: `在... 里`,
      traditional: `在... 裏`,
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `非常<br>
      <span class="pinyin">fēicháng</span><br>
      <span class="esp">mucho, muchísimo, extremadamente</span><br><br>
      Compared to 很, it's stronger and may feel a bit formal, but can come up in conversation. It can also be repeated "非常非常" in a sentence, whereas 很 cannot be repeated.<br>
      <span class="circle-word">立</span> 他现在非常非常有钱 <span class="pinyin">tā xiànzài fēicháng fēicháng yǒu qián</span> <span class="esp">Él ya está tapado en plata.</span> <span class="circle-word">净</span> —好吃吗? —非常好吃 <span class="esp">—Está rico? —Uff, riquísimo.</span> <span class="circle-word">典</span> 我非常喜欢这本书 <span class="pinyin">wǒ fēicháng xǐhuān zhè běn shū</span> <span class="esp">Adoro este libro.</span>`,
      handwritten: `非常`,
      traditional: `非常`,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `My most adventurous trip, or <u>up there in the top three</u> was Tajikistan.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">everything in due time; all in good time</span> ☜ <span class="esp">todo a su tiempo</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: `<span class="title">flood out</span> ☜ <span class="esp">huir por culpa de la inundación; salir en masa; hacer salir a borbotones (figurativo)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Right after the U.S. went to Afghanistan in 2001, the heroin /ˈhɛroʊɪn/ trade just flooded out of Afghanistan like crazy.</span> <span class="skull">☠︎︎</span> <span class="example">People living along the shoreline were flooded out.</span> <span class="esp">La gente que vivía por la orilla tuvieron que salir por la inundación.</span> <span class="skull">☠︎︎</span> <span class="example">When the alarm sounded, people flooded out of the hall.</span> <span class="skull">☠︎︎</span> <span class="example">Refugees flooded out the region.</span><br><br>
      <span class="baal">𖤐︎</span> "flood into" reflects the opposite. When people flood out/in, they move as fast as they can. <span class="skull">☠︎︎</span> <span class="example">Cheap goods flooded into the market.</span> <span class="skull">☠︎︎</span> <span class="example">The river flooded out into the fields.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `в чём смысл...? <span class="esp">Cuál es el sentido (de)...? / De qué sirve...?</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `не зр<span class="stress">я</span> <span class="esp">no en vano, no es de extrañar que, no perder la (ida/llevada/cualquier acción), servir (hacer algo), y (lo dijo/hizo) con buena razón</span><br>
      <span class="star">☆</span> Я привёз кальян, ещё другой был кальян у ведущего. Не зря, короче, привёз. Думал, зря привезу, там же ещё они с детьми приехали. <span class="esp">Llegué con una cachimba, y había otra que era del anfitrión. Al final no perdí la traída (de la cachimba). Pero pensé, voy a perder la traída, igual vienen con niños.</span> <span class="star">☦</span> Пусть это будет не зря. <span class="esp">Qué no sea en vano.</span> <span class="star">☆</span> Всё не зря. <span class="esp">Todo sirve/Valió(Vale) la pena.</span> <span class="star">☦</span> Не зря говорят «утро вечера мудрен<span class="stress">е</span>е» <span class="esp">Con razón/No en vano/Por algo/Bien dicen "mañana lo ves con más calma".</span> <span class="star">☆</span> Не тратьте время зря. <span class="esp">No pierda (el) tiempo.</span> <span class="star">☦</span> Не зря ждал. <span class="esp">No perdí la espera/Sirvió esperar.</span> <span class="star">☆</span> Не зря тебе говорил. <span class="esp">Por algo se lo dije.</span><br><br>
      <span class="sickle">☭</span> The opposite, "зря", is also common. <span class="star">☆</span> [context: someone sends a video and asks if they watched it] —Посмотрел видео? —Нет. —Очень зря. <span class="esp">—Mal.</span> <span class="or">or</span> <span class="esp">Usted se lo pierde.</span> <span class="star">☦</span> Зря ты не пришёл/посмотрел/и т.д. <span class="esp">Qué pesar que no viniste/lo viste.</span> (but it better expresses the idea of missing out on something, probably a better translation could be "se perdió la fiesta/experiencia/etc.") <span class="star">☆</span> Зря ты беспокоишься. <span class="esp">Haces mal en preocuparte/Te preocupas demasiado/Te preocupas por nada.</span> <span class="star">☦</span> Зря ты пришла. <span class="esp">No debiste haber venido/Hiciste mal en venir.</span> <span class="star">☆</span> Зря я это сделал. <span class="esp">No debí haber dicho eso</span> (=regret) <span class="or">or</span> <span class="esp">Hice eso para nada.</span> (=wasted effort)`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `现在<br>
      xiànzài<br>
      <span class="esp">ahora, ya (en este momento)</span><br><br>
      <span class="circle-word">般</span> 我现在很忙 <span class="pinyin">wǒ xiànzài hěn máng<span> <span class="esp">Estoy ocupado ahorita mismo</span> <span class="circle-word">竹</span> 现在这里有很多人 <span class="pinyin">xiànzài zhèlǐ yǒu hěnduō rén</span> <span class="esp">Ya hay bastante gente aquí.</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `нел<span class="stress">о</span>вко <span class="esp">incómodo; vergüenza, pena</span><br>
      <span class="star">☆</span> Я думал, блин, сейчас неловко будут себя чувствовать. <span class="esp">Y pensé, "juemadre, ahora todos se van a sentir incómodos".</span> <span class="star">☦</span> Неловко в<span class="stress">ы</span>шло. <span class="esp">Eso fue incómodo/Qué pena.</span> <span class="star">☆</span> Хватит делать это! Это реально неловко! Мне за тебя реально стыдно. <span class="esp">Deje de hacer eso! Qué pena! Me hace dar pena.</span> <span class="star">☦</span> Мне было неловко отказывать. <span class="esp">Me daba pena decir que no.</span><br><br>
      <span class="sickle">☭</span> According to a Redditor, неловко is for casual things, and стыдно for nudity, body cases, and more serious things.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `достав<span class="stress">а</span>ть <span class="esp">sacar; conseguir; alcanzar (un lugar a cierta distancia)</span><br>
      <span class="star">☆</span> Я когда начал кальяны доставать... <span class="esp">Cuando empecé a sacar las cachimbas...</span> <span class="star">☦</span> Достать билет в театр. <span class="esp">Conseguir un entrada al teatro.</span> <span class="star">☆</span> Достать рукой до потолк<span class="stress">а</span> (м. потол<span class="stress">о</span>к). <span class="esp">Alcanzar el techo con la mano.</span>`,
      inflection: `<span class="aspect">несов:</span> достав<span class="stress">а</span>ть <span class="aspect">сов:</span> дост<span class="stress">а</span>ть`,
      russianLinks: [
      { char: 'доставать', url: 'https://ru.wiktionary.org/wiki/%D0%B4%D0%BE%D1%81%D1%82%D0%B0%D0%B2%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `почувствовать на себе <span class="esp">sentir en carne propia, sentir (sobre uno mismo algo), experimentar</span><br>
      Apparently, the most common way it is used is with взгляд.<br>
      <span class="star">☆</span> Я когда начал кальяны доставать, почувствовал на себе кос<span class="stress">ы</span>е взгляды. <span class="esp">Cuando empecé a sacar las cachimbas, sentía que me miraban de reojo.</span> <span class="star">☦</span> Правда ли то, что можно почувствовать не себе чужой взгляд? <span class="esp">Será verdad que uno puede sentir cuando alguien lo mira a uno?</span> <span class="star">☆</span> В будущем они молодёжь будет чувствовать на себе последствия изменения климата. <span class="esp">En el futuro los jóvenes van a sentir en carne propia las consecuencias del cambio climático.</span> `,
      inflection: `<span class="aspect">несов:</span> чувствовать <span class="aspect">сов:</span> почувствовать`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: 'чувствовать', url: 'https://ru.wiktionary.org/wiki/%D1%87%D1%83%D0%B2%D1%81%D1%82%D0%B2%D0%BE%D0%B2%D0%B0%D1%82%D1%8C' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `经常 | 常 | 常常<br>
      <span class="pinyin">jīngcháng | cháng | chángcháng<pan><br>
      <span class="esp">con frecuencia, a menudo, bastante</span><br><br>
      <span class="gold">常常</span> seems to be less common than just one 常, as the latter is enough and correct. To form the negative of 常常, say 不常. <span class="circle-word">曹</span> 然后她常常说的一句话是... <span class="pinyin">ránhòu tā chángcháng shuō de yī jù huà shì</span> <span class="esp">Y algo que él repetía era...</span> <span class="or">or</span> <span class="esp">...que decía bastante era...</span> <span class="unpack">⟨WHERE</span> 句 measure for sentences/lines<span class="unpack">⟩</span> <span class="circle-word">桥</span> 我不常那里 <span class="pinyin">wǒ bù cháng nàli</span> <span class="esp">No voy allá con frecuencia.</span><br><br>
      <span class="gold">经常</span> is used more often in daily life, apparently, although this may not be sctrictly right. My thought is all three are used. It's also the adjective "common". <span class="circle-word">忠</span> 我经常乘巴士回家 <span class="pinyin">wǒ jīngcháng chéng bāshì huíjiā</span> <span class="esp">Normalmente me devuelvo para la casa en bus.</span> <span class="unpack">⟨WHERE</span> 乘 ride; 巴士 bus<span class="unpack">⟩</span> <span class="circle-word">禅</span> 在这个城市, 堵车是很经常的 <span class="pinyin">zài zhège chéngshì, dǔchē shì hěn jīngcháng de</span> <span class="esp">Los trancones son bastantes/comúnes en esta ciudad.</span>`,
      handwritten: `经常 | 常 | 常常`,
      traditional: `經常 | 常 | 常常`,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `很棒!<br>
      <span class="pinyin">hěn bàng</span><br>
      <span class="esp">muy bien/bueno, excelente, increíble, fantástico</span><br><br>
      <span class="gold">棒</span> or 很棒 is the go-to praise word for most daily conversations. It's the equivalent of "great/awesome". <span class="circle-word">灵</span> 然后觉得 "很棒!" <span class="esp">Y entonces pensé, "bieeen!"</span> <span class="circle-word">空</span> 你很棒 <span class="esp">Ud. es el mejor</span> <span class="circle-word">彩</span> 你的中文很棒 <span class="esp">Su chino es muuy bueno.</span> <span class="circle-word">圆</span> 做得很棒 <span class="pinyin">zuò de hěn bàng</span> <span class="esp">Lo hizo genial.</span>`,
      handwritten: `很棒`,
      traditional: `很棒`,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: `记得 vs. 记住<br>
      <span class="pinyin">jìde vs. jìzhù</span><br>
      <span class="esp">recordar, acordarse</span><br><br>
      <span class="gold">记住</span> probably can be interpreted as "no olvidarse de", where seemingly the importance of the thing being remembered or ability to remember is bigger, but that's my take. So, 记住 is closer to "memorize". <span class="circle-word">流</span> 我记得我也认识一个人 <span class="pinyin">wǒ jìde wǒ yě rènshí yī gè rén</span> <span class="esp">Yo me acuerdo haber conocido/visto a alguien [así] también.</span> <span class="unpack">⟨WHERE</span> 记得 remember; 认识 know/recognize/be familiar with<span class="unpack">⟩</span> <span class="circle-word">严</span> 我记得这是我出生的地方 <span class="pinyin">wǒ jìde zhè shì wǒ chūshēng de dìfang</span> <span class="esp">Me acuerdo que aquí fue donde nací.</span> <span class="circle-word">德</span> 我刚刚记住了他的电话号码 <span class="pinyin">wǒ gānggāng jìzhù le tā de diànhuà hàomǎ</span> <span class="esp">Ya me acordé de su número de celular.</span> <span class="circle-word">洲</span> 记住我的电话号码啊 <span class="pinyin">jìzhù wǒ de diànhuà hàomǎ a</span> <span class="esp">Bueno, acuérdese de mi número.</span> (=se lo voy a decir, no se le vaya a olvidar) <span class="unpack">⟨WHERE</span> 啊 softens it and makes it warm, like "okay?"<span class="unpack">⟩</span>`,
      handwritten: `记得`,
      traditional: `記得`,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: 'difference between 记得 and 记住', url: 'https://www.reddit.com/r/ChineseLanguage/comments/n7vc97/%E8%AE%B0%E4%BD%8F%E8%AE%B0%E5%BE%97_do_both_mean_the_same_thing/?show=original' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `к<span class="stress">о</span>со смотреть (на кого-то) <span class="or">или</span> брос<span class="stress">а</span>ть (на кого-то) кос<span class="stress">о</span>й взгляд <span class="esp">mirar de reojo/mal (a alguien)</span><br>
      <span class="sickle">☭</span> Тоже есть "смотреть <span class="stress">и</span>скоса". Слова "<span class="stress">и</span>скоса" используется только в сочетании с глаголами, выражающими взгляд - "взглянуть", "глядеть", "поглядывать", "смотреть". Согласно Ngram, "смотреть косо" встречается намного чаще, чем "смотреть искоса".<br>
      <span class="sickle">☭</span> On the difference in meaning between the two, a HiNative user says: "Если я смотрю на вас искоса, возможно я глазки строю и заигрываюсь с вами. А может я просто хочу, чтоб вы видели, что я на вас смотрю и бросаю быстрые взгляды искоса. Это не несёт негативной окраски. Но смотреть косо имеет переносный смысл "иметь о ком-то не очень хорошее мнение".<br>
      <span class="star">☆</span> Я выходила на улицу и проходила мимо парня, который выглядел моего возраста или моложе, он нахм<span class="stress-y">у</span>рил бр<span class="stress">о</span>ви (ж. бровь) и бр<span class="stress">о</span>сил на меня косой взгляд. <span class="esp">Salía yo a la calle y pasé al lado de un man que se veía de mi edad o todavía más joven, frunció el ceño y me miró todo feo/de reojo.</span> <span class="star">☦</span> Не надо смотреть на меня искоса: помою я сейчас посуду. <span class="esp">No tiene que mirarme rayado: ya voy a lavar los trastes.</span> <span class="star">☆</span> Люди на улице косо смотрели на меня, когда я начала танцевать. <span class="star">☦</span> Не буду я у него просить, он и так на меня косо смотрит. <span class="esp">No le voy a pedir nada a él, igual hace si no mirarme feo.</span> <span class="unpack">⟨WHERE</span> он и так si igual él..., ya de por sí él...<span class="unpack">⟩</span> <span class="star">☆</span> Я всего лишь купила пива, а продавщица уже на меня косо посмотрела. <span class="esp">Compré cerveza solamente, y la de la tienda me miró de reojo/todo feo.</span>`,
      inflection: `<span class="aspect">несов:</span> брос<span class="stress">а</span>ть <span class="aspect">сов:</span> бр<span class="stress">о</span>сить
      <span class="aspect">несов:</span> нахм<span class="stress-y">у</span>ривать <span class="aspect">сов:</span> нахм<span class="stress-y">у</span>рить`,
      russianImages: [
      'https://',
      'https://'
      ],
      russianLinks: [
      { char: 'бросать', url: 'https://ru.wiktionary.org/wiki/%D0%B1%D1%80%D0%BE%D1%81%D0%B0%D1%82%D1%8C' },
      { char: 'нахмурить', url: 'https://ru.wiktionary.org/wiki/%D0%BD%D0%B0%D1%85%D0%BC%D1%83%D1%80%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'https://',
      'https://'
      ],
      links: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      english: ``,
      englishImages: [
      'https://',
      'https://'
      ],
      englishLinks: [
      { char: ' ', url: 'https://' },
      { char: ' ', url: 'https://' },
      ],
      russian: `никот<span class="stress">и</span>н <span class="esp">nicotina</span><br>
      <span class="star">☆</span> Никотин опереж<span class="stress">а</span>ет наркотики по скорости возникновения зависимости. <span class="esp">La nicotina supera a las drogas en aparación de adicción.</span><br><br>
      <span class="sickle">☭</span> опереж<span class="stress">а</span>ть takes the genitive.`,
      inflection: `<span class="aspect">несов:</span> опереж<span class="stress">а</span>ть <span class="aspect">сов:</span> оперед<span class="stress">и</span>ть`,
      russianLinks: [
      { char: 'опережать', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D0%BF%D0%B5%D1%80%D0%B5%D0%B6%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `раскл<span class="stress">а</span>дывать <span class="esp">colocar, poner, organizar; abrir (un sofá cama)</span><br>
      This verb insinuates placing things in their place, like on a shelf, or for example taking items from a bag and onto a table. It's probably closer to "lay out" or "arrange".<br>
      <span class="star">☆</span> Ну и короче сказали "да, всё нормально, можешь там раскладывать." <span class="esp">Y pues bueno, al final me dijeron "sí, todo bien, puede organizar/colocar todo ahí".</span> <span class="star">☦</span> Он любит раскладывать тарелки по цвету. <span class="esp">A él le gusta organizar los platos por color.</span> <span class="star">☆</span> Я предпочитаю раскладывать еду на тарелке отдельным секциями. <span class="esp">Me gusta más separar la comida en secciones distintas en el plato.</span> <span class="star">☦</span> Раскладывать продукты. <span class="esp">Guardar las cosas del mercado.</span> <span class="star">☆</span> Раскладывать инструменты. <span class="esp">Colocar las herramientas [sobre una mesa o algo].</span> <span class="star">☦</span> Разлож<span class="stress">и</span>ть всё по п<span class="stress">о</span>лкам/п<span class="stress">о</span>лочкам. <span class="esp">(lit.) Organizar/Colocar todo en los estantes. <span class="or">or</span> (fig.) Poner todo en orden.</span> <span class="star">☆</span> Раскладывай див<span class="stress">а</span>н (see image below), будем спать. <span class="esp">Abra el sofá cama, que vamos a dormir.</span> <span class="star">☦</span> 15 способов разложить вещи, так чтобы стало по-настоящему уютно. <span class="esp">15 maneras de organizar la ropa para que sea vea realmente acogedor.</span><br>
      <span class="sickle">☭</span> When talking about cards, laying out the cards is "разложить карты", but playing a cards game (i.e. solitaire) is "раскладывать карты/пась<span class="stress">я</span>нс = jugar a las cartas/al solitario".
      <span class="sickle">☭</span> Раскладывать (всё) по полочкам (more common than по полкам), as said above, means to sort out a problem or break something down to understand it, and it's a very common phrase. Similarly, "Всё раскладывается по полочкам" means "ya todo tiene sentido"<br>
      <span class="sickle">☭</span> The reflexive раскладываться when talking about a person could mean they're organizing their things or is lying down. When used with foldable objects (phone, foldable bed, etc.), it means they unfold.`,
      inflection: `<span class="aspect">несов:</span> раскл<span class="stress">а</span>дывать <span class="aspect">сов:</span> разлож<span class="stress">и</span>ть`,
      russianImages: [
      'https://domdivanov48.com/files/imgs/ig1111921/uglovoi-divan-lider-sv-1-d-14otp07-ppu-590x430.jpg',
      ],
      russianLinks: [
      { char: 'раскладывать', url: 'https://ru.wiktionary.org/wiki/%D1%80%D0%B0%D1%81%D0%BA%D0%BB%D0%B0%D0%B4%D1%8B%D0%B2%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `(1) display counter, (2) display case`,
      englishImages: [
      'https://furniture.ug/wp-content/uploads/2024/08/Modern-Glass-Display-Counter-7-1.jpg',
      'https://www.fiheroe.com/cdn/shop/files/stackable-lit-led-display-case-for-anime-figures-fiheroe-default-title-33890227585077_1280x.jpg?v=1686369063'
      ],
      russian: `(1) прил<span class="stress">а</span>вок, (2) витрина<br>
      <span class="star">☆</span> На прил<span class="stress">а</span>вке были разл<span class="stress">о</span>жены всякие товары.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://furniture.ug/wp-content/uploads/2024/08/Modern-Glass-Display-Counter-7-1.jpg',
      'https://www.fiheroe.com/cdn/shop/files/stackable-lit-led-display-case-for-anime-figures-fiheroe-default-title-33890227585077_1280x.jpg?v=1686369063'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `Christ the Redeemer <span class="esp">Cristo Redentor</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">marvel</span> ☜ <span class="esp">maravilla</span><br>
      <span class="title">marvel at/that</span> ☜ <span class="esp">maravillarse, asombrarse</span><br>
      <span class="skull">☠︎︎</span> <span class="example">They're genuine architectural marvels that were way beyond their time in terms of craftsmanship or build quality. </span> <span class="esp">Son auténticas maravillas que trascienden su época en cuanto a la calidad en la destreza o construcción.</span> <span class="skull">☠︎︎</span> <span class="example">This country is full of natural marvels.</span> <span class="skull">☠︎︎</span> <span class="example">I marvel at how you can remember all those facts.</span> <span class="skull">☠︎︎</span> <span class="example">He marveled that she could recite the entire play <u>from memory</u>.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">big-ass</span> ☜ <span class="esp">enorme, grande como un hijueputa</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I saw a big-ass turkey walking down the road yesterday.</span> <span class="skull">☠︎︎</span> <span class="example">I can't see with this big-ass car blocking my view.</span><br><br>
      <span class="baal">𖤐︎</span> Other common ones:<br>
      smart-ass<br>
      bad-ass<br>
      crazy-ass<br>
      long-ass<br>
      tall-ass<br>
      fat-ass<br>
      dumb-ass<br>
      cheap-ass<br>
      broke-ass<br>
      fake-ass<br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `провож<span class="stress">а</span>ть <span class="esp">acompañar; despedir (invitados, el verano/invierno...)</span><br>
      <span class="star">☆</span> Вчера мы провожали подругу на вокзал. <span class="esp">Ayer estuvimos acompañando a una amiga a la estación de trenes.</span> <span class="star">☦</span> Провод<span class="stress">и</span>л девушку до дома. <span class="esp">Acompañó a su novia hasta su casa.</span> <span class="star">☆</span> Проводить гостей. <span class="esp">Despedir a los invitados</span> (=going with them to the doorway) <span class="star">☦</span> Провожать лето с грустью. <span class="esp">Despedir el verano con tristeza.</span> <span class="star">☆</span> Приехали поп<span class="stress">ы</span>, короче, провожать оттуда, потому что мы засид<span class="stress">е</span>лись уже. <span class="esp">Llegaron unos curas/sacerdotes para hacernos salir porque ya nos habíamos quedado ahí mucho tiempo.</span>`,
      inflection: `<span class="aspect">несов:</span> провож<span class="stress">а</span>ть <span class="aspect">сов:</span> провод<span class="stress">и</span>ть`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: 'провожать', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%BE%D0%B2%D0%BE%D0%B6%D0%B0%D1%82%D1%8C' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `总是<br>
      <span class="pinyin">zǒngshì</span>
      <span class="esp">siempre</span><br><br>
      <span class="circle-word">幻</span> 他也总是跟我说... <span class="esp">Él también siempre me decía...</span> <span class="unpack">⟨WHERE</span> 跟我 is used with 说, because 说我 means "talk about me"<span class="unpack">⟩</span>`,
      handwritten: `总是`,
      traditional: `總是`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `我好喜欢我自己! <span class="esp">Me amo tanto a mí mismo! / Me amo un montón.</span>`,
      handwritten: `我好喜欢我自己`,
      traditional: `我好喜歡我自己`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `谁<br>
      <span class="pinyin">shuí</span><br>
      <span class="esp">quién?</span><br><br>
      <span class="circle-word">着</span> 这个人是谁? <span class="esp">Quién es esta persona?</span> <span class="circle-word">时</span> 那个总是跟你说"明天做"的人是谁? <span class="pinyin">nàge zǒngshì gēn nǐ shuō "míngtiān zuò" de rén shì shuí</span> <span class="esp">Quién era el que siempre le decía a usted "mañana lo hago"?</span>`,
      handwritten: `谁`,
      traditional: `誰`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `是我吗? <span class="esp">Soy yo?</span> (=as in "quién? seré yo?)`,
      handwritten: `是我吗?`,
      traditional: `是我嗎?`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `肯定 vs. 一定<br>
      <span class="pinyin">kěndìng vs. yīdìng</span><br>
      <span class="esp">definitivamente, seguro, sí o sí, obvio; demás que..., lo más seguro es que...</span><br><br>
      <span class="gold">肯定</span> means being 100% sure/certain. 一定 is an inference, similar to "must" in English to conclude something has to be true after looking at evidence. Probably 一定 is used a little bit more, but a bit less certain than 肯定. Also, 肯定 can mean "be sure".<br>
      不一定 means "not necessarily".<br>
      <span class="circle-word">奥</span> 这么晚还不回消息, 她一定是睡着了 <span class="pinyin">zhème wǎng hái bù huí xiāoxi, tā yīdìng shì shuìzháo le</span> <span class="esp">Aún siendo tan tarde no me ha respondido, demás que ya se durmió.</span> <span class="unpack">⟨WHERE</span> 还 still/yet; 睡着 fall asleep<span class="unpack">⟩</span> <span class="circle-word">無</span>  他肯定知道答案, 只是不想说 <span class="pinyin">tā kěndìng zhīdào dá'àn, zhǐshì bù xiǎng shuō</span> <span class="esp">Seguro/Obvio sabe la respuesta, sino que no la quiere decir.</span> <span class="unpack">⟨WHERE</span> 答案 answer/solution; 只是 its' just that<span class="unpack">⟩</span> <span class="circle-word">幽</span> 这个肯定不是我的 <span class="esp">Ese definitivamente no soy yo.</span> <span class="circle-word">感</span> 我一定去 <span class="esp">Seguro que voy.</span> <span class="circle-word">世</span> 我一定帮你 <span class="pinyin">wǒ yīdìng bāng nǐ</span> <span class="esp">Claro/Por supuesto que te ayudo.</span> <span class="circle-word">自</span> 我肯定 <span class="esp">Estoy seguro.</span>`,
      handwritten: `肯定 vs. 一定`,
      traditional: `肯定 vs. 一定`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">no... than...</span> ☜<br>
      <span class="skull">☠︎︎</span> <span class="example">I know Ephesus /ˈɛfɪsəs/ is technically already on the 'ancient wonders' list, but it's in <u>no worse condition</u> than Machu Picchu.</span> <span class="skull">☠︎︎</span> <span class="example">She's no smarter than her brother.</span> <span class="skull">☠︎︎</span> <span class="example">You're no worse off than you were before</span> <span class="skull">☠︎︎</span> <span class="example">He's no better than a common thief.</span> <span class="skull">☠︎︎</span> <span class="example">That place is no better than a dump.</span> <span class="skull">☠︎︎</span> <span class="example">Life here is no different than back home.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">contender</span> ☜<br>
      <span class="skull">☠︎︎</span> <span class="example">Bobby is a good contender for the championship this year.</span> <span class="skull">☠︎︎</span> <span class="example">She's no longer a contender for the world title after her <u>latest</u> defeat.</span> <span class="skull">☠︎︎</span> <span class="example">These new running shoes are a strong contender for my daily workout gear.</span> <span class="skull">☠︎︎</span> <span class="example">Surely Angkor Wat and Timbuktu are more viable /ˈvaɪəbəl/ contenders for one of the seven wonders of the world.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">hacer un nudo</span> tie a knot, tie the rope/cord into a knot, tie a knot in a rope, make a knot (understandable but less natural)`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `My pants <u>stay put</u>/stay in place when I'm still, but <u>slide/slip down</u> when I walk.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `Every time I look up the 7 wonders of the world, it's a different list. It's not really a <u>set-in-stone</u> of a list, and it's inconsistent enough that who cares what's <u>on</u> the list at this point.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">amount to</span> ☜ <span class="esp">ascender a (of a price); reducirse a; equivale a, [en la práctica] es lo mismo que; llegar a ser</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The big storm didn't <u>amount to much</u>. Just some rain and a little wind.</span> <span class="esp">La gran tormenta no llegó a ser gran cosa. Fue si no lluvia y vientecito.</span> <span class="skull">☠︎︎</span> <span class="example">The told him he would never amount to anything, but he proved them wrong.</span> <span class="skull">☠︎︎</span> <span class="example">The platform of the guy running for mayor amounts to one thing: lower taxes for everyone.</span> <span class="esp">La plataforma del candidato a alcalde se reduce a una sola cosa: menores impuestos para todos.</span> <span class="skull">☠︎︎</span> <span class="example">Her words amount to nothing.</span> <span class="esp">Sus palabras equivalen a absolutamente nada.</span> <span class="skull">☠︎︎</span> <span class="example">The milk, eggs, and cheese amount to <span class="or">or</span> sum up to $10.</span> <span class="skull">☠︎︎</span> <span class="example">This amounts to a betrayal.</span> <span class="esp">Esto equivale a una traición.</span> <span class="skull">☠︎︎</span> <span class="example">This amounts to admitting defeat.</span> <span class="esp">Esto equivale a admitir la derrota.</span> <span class="skull">☠︎︎</span> <span class="example">Refusing to answer amounts to an <u>admission of guilt</u>.</span> <span class="esp">Negarse a responder equivale a una admisión de culpa.</span> <span class="skull">☠︎︎</span> <span class="example">Any other list amounts to little more than...</span> <span class="esp">Cualquier otra lista adicional reduciría todo a poco más que...</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">be deserving of</span> ☜ <span class="esp">ser merecedor de</span><br>
      <span class="skull">☠︎︎</span> <span class="example">His efforts are deserving of praise.</span> <span class="skull">☠︎︎</span> <span class="example">She is truly deserving of this award.</span> <span class="skull">☠︎︎</span> <span class="example">There are much more deserving claims to the title.</span> <span class="esp">Hay candidaturas mucho más merecedoras del título.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `They organize a kart competition <u>among</u> the kids of my neighborhood.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `засид<span class="stress">е</span>ться (casual) <span class="esp">quedarse más tiempo de lo debido, quedarse tarde</span><br>
      Чаще всего "засидеться" употребляется, когда ты находишься в гостях (=abusar de la estancia como invitado), но можно и где-то ещё. "Se está quedando más tiempo y ya cansa" while it's still happening is more frequently said as "засиделся", not "засиживается".<br>
      <span class="star">☆</span> Чувствую, что засиделся у друзей. <span class="esp">Siento que molesté a mis amigos (quedándome más tiempo en sus casas)</span> <span class="star">☦</span> Да... чего-то мы вчера засиделись! <span class="esp">Sí... como que nos quedamos todo tarde ayer.</span> (=a friendly gathering) <span class="star">☆</span> Она регулярно зас<span class="stress">и</span>живается допоздн<span class="stress">а</span> над своим французким. <span class="esp">Ella muchas veces se queda hasta tarde / se trasnocha estudiando francés.</span> <span class="star">☦</span> Пойду домой, а то я у вас уже засиделся. <span class="esp"> Me voy pa' la casa, porque o si no me quedo acá molestándolos.</span> <span class="star">☆</span> Моя подруга засиделась в гостях, и я не знаю, как ей сказать, чтобы она вышла. <span class="esp">Mi amiga se está quedando mucho tiempo ya en mi casa, y no sé cómo decirle para que se vaya.</span> <span class="star">☦</span> —Ты почему так поздно пришла домой? —Я засиделась в библиотеке. Не заметила, что уже подзно. <span class="star">☆</span> —Что-то Ани долго нет. —Наверное засиделась в кафе с подругами. <span class="esp">—Pero qué pasa pues que hace rato Ana no ha llegado. —Tal vez se quedó en el café con las amigas de ella.</span> <span class="star">☦</span> —Мама, я иду на вечеринку. —Хорошо. Только не засиживай, чтобы в 9 была дома. <span class="esp">...—Bueno, pero no se quede tarde, qué esté a las 9 en la casa.</span> <span class="star">☆</span> Приехали, короче, проваживать оттуда, потому что мы засиделись уже. <span class="esp">Llegaron pues para quitarnos/sacarnos de ahí porque ya nos habíamos quedado mucho tiempo.</span>`,
      inflection: `<span class="aspect">несов:</span> зас<span class="stress">и</span>живаться <span class="aspect">сов:</span> засид<span class="stress">е</span>ться`,
      russianLinks: [
      { char: 'засидеться', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D1%81%D0%B8%D0%B4%D0%B5%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `скам<span class="stress">е</span>йка<br><br>`,
      russianImages: [
      'https://hitsad.ru/pictures/product/big/80394_big.jpg',
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `допоздн<span class="stress">а</span> <span class="esp">hasta tarde</span><br>
      <span class="star">☆</span> Я не спал допоздна. <span class="esp">Me acosté todo tarde.</span> <span class="star">☦</span> Вчера уч<span class="stress">и</span>лся допоздна. <span class="esp">Anoche estudié hasta tarde.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `当然<br>
      <span class="pinyin">dāngrán</span><br>
      <span class="esp">por supuesto, claro, obvio</span><br><br>
      <span class="circle-word">模</span> 当然，答案是二者都有道理 <span class="pinyin">dāngrán, dá'àn shì èrzhě dōu yǒu dàoli</span> <span class="esp">Claro, la respuesta es que ambos/as tienen sentido.</span> <span class="unpack">⟨WHERE</span> 道理 sense/reason/principle<span class="unpack">⟩</span> <span class="circle-word">熏</span> 你当然可以参加这个会议 <span class="pinyin">nǐ dāngrán kěyǐ cānjiā zhège huìyì</span> <span class="esp">Claro que puedes participar en la reunión.</span>`,
      handwritten: `当然`,
      traditional: `當然`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `遍 vs. 次<br>
      <span class="pinyin">biàn vs. cì</span><br>
      <span class="esp">vez</span><br><br>
      次 is a separate occasion, so each instance is a separate event, often at different times or places. While 遍 is when you repeat the same action from beginning to end, like rewatching, re-reading, relistening, redoing...<br>
      <span class="circle-word">华</span> 你已经说了很多遍 <span class="pinyin">nǐ yǐjīng shuō le hěnduō biàn</span> <span class="esp">Ya lo he repetido/dicho un montón de veces.</span> <span class="unpack">⟨WHERE</span> 已经 already<span class="unpack">⟩</span> <span class="circle-word">春</span> 这个问题我问过很多次 <span class="pinyin">zhège wèntí wǒ wèn guò hěnduō cì</span> <span class="esp">He hecho la misma pregunta en muchas ocasiones.</span> <span class="circle-word">佛</span> 我玩儿二次 <span class="pinyin">wǒ wánr èr cì</span> <span class="esp">Lo he jugado en dos veces.</span> (=whether I beat the game or not is unknown) <span class="circle-word">悟</span> 我玩儿了一遍 <span class="pinyin">wǒ wánr le yī biàn</span> <span class="esp">Lo he jugado una vez.</span> (=I played it from start to finish) <span class="circle-word">霜</span> 这部电影我看了一次 <span class="pinyin">zhèbù diànyǐng wǒ kàn le yī cì</span> <span class="esp">Me he visto esa película una vez.</span> (using 遍 instead here in this example clearly denotes you watched the movie from start to finish.)`,
      handwritten: `遍 vs. 次`,
      traditional: `遍 vs. 次`,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E9%81%8D.png',
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Я и говорю <span class="esp">Por eso digo / Eso es lo que yo digo</span><br>
      <span class="star">☆</span> —Он вообще не слушает. —Я и говорю. <span class="esp">—Es que él no escucha. —Es lo que yo digo.</span> <span class="star">☦</span> —Туризм в Польшу не был распространён. —Из Беларуси ездили в Польшу. —Я и говорю: не был распространён. <span class="esp">...—Vuelvo y digo: no era muy común/extendido.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `курица (сленг) = глупая женщина <span class="esp">descerebrada</span><br>
      <span class="star">☆</span> Засиделись у родителей. Звонит супруга с криками: "Ты не у родн<span class="stress">и</span> (ж. родн<span class="stress">я</span>), а с какой нить курицей!" <span class="esp">...con alguna descerebrada/estúpida.</span><br><br>
      <span class="sickle">☭</span> родн<span class="stress">я</span> (разг.) means "familiares" and it's always used in singular. It may refer to the core family, but it talks more about the second-order family.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `быть под градусом <span class="esp">estar bajo los efectos del alcohol</span><br>
      быть под м<span class="stress-y">у</span>хой <span class="esp">estar prendido</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `протрезв<span class="stress">е</span>ть <span class="esp">quitarse la borrachera, estar sobrio otra vez</span><br>
      <span class="star">☆</span> По щелк<span class="stress-y">у</span> п<span class="stress">а</span>льцев протрезветь невозможно. <span class="esp">Es imposible quitarse la borrachera con un chasquido de dedos.</span> <span class="star">☦</span> Он ещё долго не мог протрезветь. <span class="esp">Hace rato que no ha podido quitarse la borrachera.</span>`,
      inflection: `<span class="aspect">несов:</span> трезв<span class="stress">е</span>ть <span class="aspect">сов:</span> протрезв<span class="stress">е</span>ть`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: 'протрезветь', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%BE%D1%82%D1%80%D0%B5%D0%B7%D0%B2%D0%B5%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `зав<span class="stress">я</span>зывать <span class="esp">amarrar, atar; entablar (una conversación); empezar (una relación); dejar (un mal hábito); concluir (un trato, o algo serio)</span><br>
      In slang, it means<span class="star">☆</span> Завяз<span class="stress">а</span>ть <span class="stress-y">у</span>зел. <span class="esp">Amarrar/Hacer un nudo.</span> <span class="star">☦</span> Как завязать шнур<span class="stress">и</span> (м. шнур<span class="stress">о</span>к), чтобы не разв<span class="stress">я</span>зывались? <span class="esp">Cómo amarrarse los cordones para que no se aflojen?</span> <span class="star">☆</span> Завязать галстук. <span class="esp">Amarrarse la corbata.</span> <span class="star">☦</span> Завязать бант. <span class="esp">Hacerse un moño.</span> <span class="star">☆</span> Как завязать шнур<span class="stress">о</span>к на штан<span class="stress">а</span>х. <span class="esp">Cómo amarrarse el pantalón?</span> <span class="star">☦</span> Он скромный, никогда не может сам завязать разговор. <span class="esp">Él es tímido y no es capaz de entablar una conversación.</span> <span class="star">☆</span> Миша никогда не может завязать разговор с понравившейся девушкой - ему не хватает уверенности в себе. <span class="esp">Misha nunca logra iniciar una conversación con algúna mujer que le guste; le falta confianza en sí mismo.</span> <span class="star">☦</span> На вечеринке не удалось завязать разговор с директором той компании, где я хочу работать. <span class="star">☆</span> Выучи хотя бы несколько фраз, чтобы мочь завязать разговор. <span class="star">☦</span> Завязать отношение или знакомство. <span class="esp">Entablar/Empezar una relación o amistad.</span>`,
      inflection: `<span class="aspect">несов:</span> зав<span class="stress">я</span>зывать <span class="aspect">сов:</span> завяз<span class="stress">а</span>ть`,
      russianLinks: [
      { char: 'завязывать', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D0%B2%D1%8F%D0%B7%D1%8B%D0%B2%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `общ<span class="stress">е</span>ственный <span class="esp">público</span><br>
      <span class="star">☆</span> И вот эти общественные парки закрываются обычно после заката.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `вообще: Used very often at the beginning of a sentence to mean "en general/normalmente".<br>
      "А вообще..." can mean "y por cierto / ah, y de paso...". For example, "А вообще лайфхак как определить готовность разогрева масла - кинуть кусочек еды что будешь жарить туда. Когда будет булькать как тебе нравится то масло стало ок."`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `производ<span class="stress">и</span>тель <span class="esp">fabricante, productor</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `перевернуться с ног на г<span class="stress">о</span>лову (used but fits slightly formal settings better) <span class="esp">ponerse patas arribas</span><br>
      "вверх дном" may be a more casual alternative.<br>
      <span class="star">☆</span> За последнее время сильно всё перевернулось с ног на логову. <span class="star">☦</span> Эта новость всё перевернула с ног на голову. <span class="esp">Esta noticia puso todo patas arribas.</span> <span class="star">☆</span> Моя жизнь повернулась вверх дном.`,
      inflection: `<span class="aspect">несов:</span> перевор<span class="stress">а</span>чиваться <span class="aspect">сов:</span> переверн<span class="stress-y">у</span>ться`,
      russianLinks: [
      { char: 'перевернуться', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%B5%D1%80%D0%B5%D0%B2%D0%B5%D1%80%D0%BD%D1%83%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `запуск<span class="stress">а</span>ть <span class="esp">lanzar (al mercado), ejecutar/iniciar (un sistema o mecanismo); descuidar</span><br>
      <span class="star">☆</span> Запускаем новый продукт в мае. <span class="esp">Lanzamos un nuevo producto en mayo.</span> <span class="star">☦</span> Запусти стир<span class="stress">а</span>лку. <span class="esp">Prenda la lavadora.</span> (everyday use) <span class="star">☆</span> Память позволяет запускать несколько программ одновр<span class="stress">е</span>м<span class="stress">е</span>нно. <span class="esp">La memoria permite ejecutar varios programas a la vez.</span> <span class="star">☦</span> Запустила себя (до 100 к.) <span class="esp">Me descuidé (y ahora peso 100 kg).</span> <span class="star">☆</span> Я (до ужаса) запустила учёбу. <span class="esp">Descuidé el estudio (horrible).</span> <span class="star">☦</span> Запустить зубы. <span class="esp">Descuidar los dientes.</span>`,
      inflection: `<span class="aspect">несов:</span> запуск<span class="stress">а</span>ть <span class="aspect">сов:</span> запуст<span class="stress">и</span>ть`,
      russianLinks: [
      { char: 'запускать', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D0%BF%D1%83%D1%81%D0%BA%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `пост<span class="stress-y">у</span>пок <span class="esp">acto, acción</span><br>
      <span class="star">☆</span> По поступкам видно, что долбоёб и крет<span class="stress">и</span>н. <span class="esp">Por sus actos se ve que es un estúpido/subnormal/hijueputa bobo/güeva y un cretino.</span> <span class="star">☦</span> Подлый поступок. <span class="esp">Un acto vil/cobarde.</span><br><br>
      <span class="sickle">☭</span> People on the Internet spell долбоёб as долбаеб.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `挺<br>
      <span class="pinyin">tǐng</span><br>
      <span class="esp">bastante, mucho, muy</span><br><br>
      <span class="gold">挺</span> has a lower degree than 很, and it often adds a 的 at the end of the sentence.<br>
      <span class="circle-word">辱</span> 我觉得你的表现挺棒的啊 <span class="pinyin">wǒ juéde nǐ de biǎoxiàn tǐng bàng de a</span> <span class="esp">Creo que tu actuación fue bastante buena.</span> <span class="circle-word">提</span> 这挺好的 <span class="esp">Qué bien! (=hiciste bien; se ve bacano) / Listo, hágale (=agreeing on a plan) /  No, está bien (=encouraging).</span> <span class="circle-word">证</span> 我挺喜欢我自己的 <span class="esp">Yo me quiero mucho.</span> <span class="circle-word">外</span> 挺远的 <span class="pinyin">tǐng yuǎn de</span> <span class="esp">Queda bastante lejos.</span><br>
      🧧 我挺你 means "yo estoy con usted (pa' las que sea)/lo apoyo" showing support, like, "I'm on your side, I'm with you, I support you" to boost their morale/motivation.`,
      handwritten: `挺`,
      traditional: `挺`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `理解<br>
      <span class="pinyin">lǐjiě</span><br>
      <span class="esp">entendimiento, comprensión, la forma de entender; entender (intelectualmente o emocionalmente), comprender/empatizar</span><br><br>
      <span class="circle-word">禅</span> 每个人对"喜欢自己"的理解 <span class="esp">La forma en que la gente entiende "amarse a sí mismo".</span> <span class="circle-word">命</span> 你不理解我 <span class="esp">Usted no me comprende</span> (=emocionalmente) <span class="circle-word">蓬</span> 你得理解他 <span class="esp">Usted tiene que entenderlo a él.</span> (=su situación o forma de ver las cosas)`,
      handwritten: `理解`,
      traditional: `理解`,
      strokeOrderImages: [
      'https://dragonmandarin.com/media/hanzi5-%E8%A7%A3.png',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `可能<br>
      <span class="pinyin">kěnéng</span><br>
      <span class="esp">tal vez, puede que, posiblemente, probablemente; posible (adjetivo)</span><br><br>
      <span class="circle-word">朗</span> 可能是他做的 <span class="esp">Puede que haya sido él el que lo hizo.</span> <span class="circle-word">二</span> 我可能有那本书 <span class="pinyin">wǒ kěnéng yǒu nàběn shū</span> <span class="esp">Puede que sí tenga ese libro.</span>`,
      handwritten: `可能`,
      traditional: `可能`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `一点点<br>
      <span class="pinyin">yīdiǎndiǎn</span><br>
      <span class="esp">un poquito, ligeramente</span><br><br>
      一点儿 and 一点点儿 are the Beijing (northern) version, probably the first one is the most common one.
      <span class="circle-word">大</span> 可能有一点点不一样 <span class="pinyin">kěnéng yǒu yīdiǎndiǎn bùyīyàng</span> <span class="esp">Puede que haya una pequeña diferencia.</span> <span class="unpack">⟨WHERE</span> 有 + degree + 不一样 is a structure<span class="unpack">⟩</span>`,
      handwritten: `一点点`,
      traditional: `一點點`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `обременнёный + тво. п. (very literary) <span class="esp">cargado de (algo negativo), agobiado por</span><br>
      Its use is not adviceable in everyday speech. The second example, I found it on Reddit mocking a guy.<br>
      <span class="star">☆</span> Обременнёный долгами. <span class="esp">Agobiado por las deudas.</span> <span class="star">☦</span> Да там и по его взгляду видно, что существо не обременнёное интеллектом. <span class="esp">Y también por su mirada, se ve que es una criatura que no está dotada de inteligencia.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `А девчонка-то понимала, что будет если добавить воды. <span class="esp">Pero la pelada sí sabía lo que iba a pasar si le echaba agua.</span><br>
      <span class="sickle">☭</span> Subjunctives like in the example ('echaba') may be expressed in Russian with verbs in infinitive form.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `убег<span class="stress">а</span>ть <span class="esp">correr, salir corriendo, irse corriendo</span><br>
      —Прям почувствовал, как она осознала, что будет дальше. Даже не знаю, что можно было сделать в ту секунду. —Начать убегать уже тогда. <span class="esp">...—Empezar a correr.</span>`,
      inflection: `<span class="aspect">несов:</span> убег<span class="stress">а</span>ть <span class="aspect">сов:</span> убеж<span class="stress">а</span>ть`,
      russianLinks: [
      { char: 'убежать', url: 'https://ru.wiktionary.org/wiki/%D1%83%D0%B1%D0%B5%D0%B6%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Verbs for "heat":<br>
      Side note: Russians don't differentiate between these since they're synonymous to each other, and there are few occasions where one cannot replace the other.<br><br>
      <span class="sickle">☭</span> греть <span class="esp">calentar (en general, de manera inespecífica)</span><br>
      <span class="star">☆</span> Луна св<span class="stress">е</span>тит, но не гр<span class="stress">е</span>ет. <span class="esp">La luna da luz/ilumina pero no calienta.</span> <span class="star">☦</span> Эта куртка вообще не греет. <span class="esp">Esta chaqueta no calienta nada.</span><br>
      <span class="sickle">☭</span> нагр<span class="stress">е</span>ть <span class="esp">calentar (alcanzando una cierta temperatura), llevar a cierta temperatura</span> (разогреть масло is also used) (the most used one because it's broader)<span class="esp">; estafar a alguien (con mentiras)</span> (=slang but not very common)<br>
      <span class="star">☆</span> Еб<span class="stress">а</span>ть, там масло так нагрели, что оно воспламен<span class="stress">и</span>лось, пиздец. <span class="esp">Ay marica, calentaron tanto el aceite que se encendió. Juemadre.</span> <span class="star">☦</span> Нагреть металл до высокой температуры. <span class="star">☆</span> Самый дешёвый способ нагреть бассейн. <span class="esp">La forma más barata de calentar una piscina.</span> <span class="star">☦</span> Нагрев<span class="stress">а</span>й пока металл не покрасн<span class="stress">е</span>ет. <span class="esp">Caliente el metal hasta que se enrojezca.</span> <span class="star">☆</span> Можно ли нагревать мёд? <span class="esp">La miel se puede calentar?</span> <span class="star">☦</span> Меня нагрели. <span class="esp">Me estafaron.</span> <span class="star">☆</span> Меня нагрели на 5 тысяч. <span class="esp">Me tumbaron cinco mil.</span><br>
      <span class="sickle">☭</span> согр<span class="stress">е</span>ть <span class="esp">calentar (del frío con una cobija o estando adentro, normalmente las manos, los pies, el cuerpo, un animal...)</span><br>
      <span class="star">☆</span> В комнате было холодно и он согрелся. <span class="esp">Hacía frío en el cuarto, entonces se abrigó</span> <span class="star">☦</span> Как быстро согреть холодные ноги. <span class="star">☆</span> Моя пицца остыв<span class="stress">а</span>ла, и мой кот решил её согреть. <span class="esp">Mi pizza se estaba enfríando, así que mi gato decidió calentarla (=poniéndose él encima de la pizza para calentarla con el cuerpo).</span><br>
      <span class="sickle">☭</span> подогр<span class="stress">е</span>ть <span class="esp">calentar (un poquito o lo necesario para comer)</span> (used with food) (many times substituted by погреть, разогреть, and нагреть)
      <span class="star">☆</span> Каша ост<span class="stress">ы</span>ла и её надо подогреть. <span class="esp">Se me enfrío la avena y tengo que calentarla.</span> <span class="star">☦</span> Подогреть в микроволн<span class="stress">о</span>вке. <span class="star">☆</span> Как подогреть бут<span class="stress">ы</span>лочку. <span class="esp">Cómo calentar un tetero.</span><br>
      <span class="sickle">☭</span> разогр<span class="stress">е</span>ть <span class="esp">calentar (comida que ya estaba caliente (=recalentar) que o está congelada o sacada de la nevera); precalentar (un sartén/horno o los músculos para ejercitarse; calentar un público (said of an opening band/act)</span> (used especially when the food is frozen or too cold, so it's a stronger version of подогреть as the food may be hotter)<br>
      <span class="star">☆</span> Возьми курицу из холодильника и разогрей на ужин. <span class="star">☦</span> Разогреть еду в микроволновке. <span class="star">☆</span> Разогрейте дух<span class="stress">о</span>ку до 200 (двухс<span class="stress">о</span>т) градусов. <span class="esp">Precaliente el horno a 200°C</span> <span class="star">☦</span> В рецепте не написано насколько греть/нагреть/разогреть масло. <span class="star">☆</span> Мне нужно разогреться перед тренировкой. <span class="esp">Tengo que calentar antes del entrenamiento/ejercicio.</span><br>
      <span class="sickle">☭</span> прогр<span class="stress">е</span>ть <span class="esp">calentar (el carro en época de invierno)</span><br>
      <span class="star">☆</span> Зимой перед поездкой надо прогревать/греть мотор/дв<span class="stress">и</span>гатель. <span class="esp">En época de invierno, antes de salir hay que calentar el motor.</span><br>
      <span class="sickle">☭</span> обогрев<span class="stress">а</span>ть <span class="esp">calentar/dar calefacción (a una casa)</span><br>
      <span class="star">☆</span> Подв<span class="stress">а</span>л обогревался бурж<span class="stress-y">у</span>йкой. <span class="esp">El sótano se calentaba con una estufa.</span> <span class="star">☦</span> Существуют разные приборы, чтобы обогревать дом. <span class="star">☆</span> Этот дом обогревается газом/электричеством. <span class="esp">La calefacción en esta casa es con gas/electricidad.</span><br>
      <span class="sickle">☭</span> отогр<span class="stress">е</span>ть <span class="esp">descongelar</span> (probably not too common, and used more often with frozen objects than with food)<br>
      <span class="star">☆</span> Что будет если отогревать машину неправильно? <span class="star">☦</span> Замёрзшие руки нельзя отогревать горячей водой.<br>
      <span class="sickle">☭</span> угреть (=нагреть) (=not used)<br>
      <span class="sickle">☭</span> пригреть (=rarely used)`,
      inflection: `<span class="aspect">несов:</span> греть <span class="aspect">сов:</span> (any from below)
      <span class="aspect">несов:</span> нагрев<span class="stress">а</span>ть <span class="aspect">сов:</span> нагр<span class="stress">е</span>ть
      <span class="aspect">несов:</span> согрев<span class="stress">а</span>ть <span class="aspect">сов:</span> согр<span class="stress">е</span>ть
      <span class="aspect">несов:</span> подогрев<span class="stress">а</span>ть <span class="aspect">сов:</span> подогр<span class="stress">е</span>ть
      <span class="aspect">несов:</span> прогрев<span class="stress">а</span>ть <span class="aspect">сов:</span> прогр<span class="stress">е</span>ть
      <span class="aspect">несов:</span> обогрев<span class="stress">а</span>ть <span class="aspect">сов:</span> обогр<span class="stress">е</span>ть
      <span class="aspect">несов:</span> отогревать <span class="aspect">сов:</span> отогреть`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: 'греть', url: 'https://ru.wiktionary.org/wiki/%D0%B3%D1%80%D0%B5%D1%82%D1%8C' },
      { char: 'нагревать', url: 'https://ru.wiktionary.org/wiki/%D0%BD%D0%B0%D0%B3%D1%80%D0%B5%D0%B2%D0%B0%D1%82%D1%8C' },
      { char: 'согревать', url: 'https://ru.wiktionary.org/wiki/%D1%81%D0%BE%D0%B3%D1%80%D0%B5%D0%B2%D0%B0%D1%82%D1%8C' },
      { char: 'подогревать', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%B4%D0%BE%D0%B3%D1%80%D0%B5%D0%B2%D0%B0%D1%82%D1%8C' },
      { char: 'прогревать', url: 'https://ru.wiktionary.org/wiki/%D1%80%D0%B0%D0%B7%D0%BE%D0%B3%D1%80%D0%B5%D0%B2%D0%B0%D1%82%D1%8C' },
      { char: 'обогревать', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D0%B1%D0%BE%D0%B3%D1%80%D0%B5%D0%B2%D0%B0%D1%82%D1%8C#%D0%BE%D0%B1%D0%BE%D0%B3%D1%80%D0%B5%D0%B2%D0%B0%CC%81%D1%82%D1%8C' },
      { char: 'отогревать', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D1%82%D0%BE%D0%B3%D1%80%D0%B5%D0%B2%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `еб<span class="stress">а</span>ть (very strong swear word)<br>
      When it introduces a sentence, ебать is the equivalent of "uy / uy quieto / ay juemadre / ay marica".<br>
      <span class="star">☆</span> Еб<span class="stress">а</span>ть, там масло так нагрели, что оно воспламен<span class="stress">и</span>лось, пиздец. <span class="esp">Ay marica, calentaron tanto el aceite que se encendió. Juemadre.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `When you're keep being mocked and teased for something you did or said:<br>
      - Come on, give it a rest.<br>
      - Oh, come on, let it go.<br>
      - Alright, alright, enough already<br>
      - Come on, cut it out.<br>
      - Come on, quit riding me.<br>
      - Give me a break, will you?<br>
      - Okay, okay, I get it, ease up one me.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">walfare</span> /ˈwɛlˌfɛr/ ☜ <span class="esp">bienestar; asistencia social del estado</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The number of household <u>on welfare</u> has risen /ˈrɪzən/ sharply.</span> <span class="esp">La cantidad de hogares que reciben ayuda del estado ha incrementado bruscamente.</span> <span class="skull">☠︎︎</span> <span class="example">My mother was in the process of working hard to <u>get us off welfare</u>, which she accomplished shortly thereafter.</span> <span class="skull">☠︎︎</span> <span class="example">The government is making deep cuts in welfare.</span> <span class="skull">☠︎︎</span> <span class="example">He was the head of a charity for the welfare of children.</span> <span class="skull">☠︎︎</span> <span class="example">The welfare of my family matters to me.</span><br>
      <span class="baal">𖤐︎</span> Related vocab:<br>
      - live on welfare<br>
      - child welfare <span class="esp">bienestar familiar</span><br>
      - welfare payments <span class="esp">pagos/transferencias de subsidios</span><br>
      - collect welfare payments <span class="esp">cobrar ayudas</span><br>
      - unemployment benefit <span class="esp">subsidio por desempleo</span><br>
      - transport grant/benefit/subsidy <span class="esp">subsidio de transporte</span><br>
      - welfare state <span class="esp">estado de bienestar</span><br>
      - welfare work(er) <span class="esp">trabajo(trabajadora) social</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">look out for</span> ☜ <span class="esp">estar pendiente de, estar atento a; ponerle cuidado a</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Look out for the package that is arriving today.</span> <span class="skull">☠︎︎</span> <span class="example">Look out for the trucks on that road.</span> <span class="skull">☠︎︎</span> <span class="example">You must look out for snakes when walking in these hills.</span> <span class="skull">☠︎︎</span> <span class="example">You must look out for your own welfare.</span> <span class="skull">☠︎︎</span> <span class="example">Can you look out for your little brother while we are away?</span> <span class="esp">Puede cuidar a su hermano menor mientras estamos por fuera?</span> <span class="skull">☠︎︎</span> <span class="example">Look out for Jimmy as he doesn't know anyone else in the group.</span> <span class="esp">Esté pendiente de Jimmy que no conoce a nadie más en el grupo.</span><br>
      <span class="baal">𖤐︎</span> This and "keep an eye out for" are interchangeable, but when the thing is expected, the latter is more common. <span class="skull">☠︎︎</span> <span class="example">Keep an eye out for <span class="or">or</span> Look out for the mailman when he arrives.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">Bueno, un paréntesis...</span><br>
      - (Just a) quick aside (casual and formal)<br>
      - As a side note<br>
      - Just to sidetrack for a second (conversational and if it's unrelated)<br>
      - If I may digress for a moment (formal)<br>
      - Just to go off on a tangent<br>
      - Before I forget (casual)`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">housekeeping items</span> ☜ <span class="esp">avisos parroquiales</span> (in a meeting)<br>
      <span class="skull">☠︎︎</span> <span class="example">Before we start, a few housekeeping items...</span> <span class="skull">☠︎︎</span> <span class="example">Let's cover housekeeping items first: the reports are due by Friday...</span> <span class="skull">☠︎︎</span> <span class="example">Quick housekeeping items...</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `不一样(的)<br>
      <span class="esp">diferente, distinto</span><br><br>
      <span class="circle-word">域</span> 我觉得X有很多很多不一样的理解 <span class="pinyin">wǒ juéde X yǒu hěnduō hěnduō bùyīyàng de lǐjiě</span> <span class="esp">Creo que X tiene muchas interpretaciones distintas.</span>`,
      handwritten: `不一样`,
      traditional: `不一樣`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `第一, 第二, 第三<br>
      <span class="pinyin">dìyī, dìèr, dìsān</span><br>
      <span class="esp">primer, segundo, tercero...</span><br><br>
      <span class="circle-word">才</span> 第一个我可以想到的是... <span class="pinyin">dìyī gè wǒ kěyǐ xiǎngdào de shì...</span> <span class="esp">Lo primero que se me viene a la mente es...</span> <span class="unpack">⟨WHERE</span> 想到 think of; 的 mirrors "<u>lo</u> primero..." <span class="unpack">⟩</span>`,
      handwritten: `第一, 第二, 第三`,
      traditional: `第一, 第二, 第三`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `样子<br>
      <span class="pinyin">yàngzi</span><br>
      <span class="esp">apariencia</span><br><br>
      <span class="circle-word">月</span> 你的样子很好看 <span class="esp">Te ves bieen! / Estás todo bonito/hermosa!</span> <span class="circle-word">参</span> 你穿这件鞋子的样子很好看 <span class="pinyin">nǐ chuān zhèjiàn xiézi de yàngzi hěn hǎo kàn</span> <span class="esp">Te ves bien/todo bonito con esos zapatos.</span> <span class="circle-word">势</span> 那把吉他的样子像小提琴 <span class="pinyin">nà bǎ jítā de yàngzi xiàng xiǎotíqín</span> <span class="esp">Como se ve esa guitarra es como un violín.</span> <span class="circle-word">静</span> 你喜欢你的样子吗? <span class="esp">Te gusta cómo eres?</span>`,
      handwritten: `样子`,
      traditional: `樣子`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `他怎么样?<br>
      <span class="pinyin">tā zěnme yàng</span><br>
      <span class="esp">Cómo es él?</span> (=personalidad o apariencia)<br><br>
      <span class="circle-word">因</span> —他怎么样? —挺好的 <span class="pinyin">—tǐng hǎo de</span> <span class="esp">—Cómo es él? —Él es bien.</span>`,
      handwritten: `他怎么样?`,
      traditional: `他怎麽樣?`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `以前 vs. 之前<br>
      <span class="pinyin">yǐqián vs. zhīqián</span><br>
      <span class="esp">antes</span><br><br>
      <span class="gold">以前</span> is used for an indefinite time in the past, like "back in the old days", while <span class="gold">之前</span> is for specific events, like "before going to bed".<br>
      <span class="circle-word">层</span> 因为以前我总是觉得... <span class="pinyin">yīnwèi yǐqián wǒ zǒngshì juéde...</span> <span class="esp">Porque (antes) siempre pensaba...</span>`,
      handwritten: `以前 vs. 之前`,
      traditional: `以前 vs. 之前`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">sighting</span> ☜ <span class="esp">avistamiento</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Lithuania /ˌlɪθuˈeɪniə/ says drone sighting turns out to be a flock of birds, after NATO summons jets.</span> <span class="skull">☠︎︎</span> <span class="example">UFO sightings no one can explain.</span> <span class="skull">☠︎︎</span> <span class="example">Ohio sees a cluster of (=<span class="esp">una serie de</span>) Bigfoot sighting reports within a three-day span.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">take someone in; shelter someone</span> ☜ <span class="esp">acoger a alguien (dar techo); dar refugio</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The family took the orphaned /ˈɔːr.fənd/ boy in.</span> <span class="skull">☠︎︎</span> <span class="example">The country shelters refugees.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `заказать <span class="esp">pedir (hacer una orden)</span> (universal)<br>
      оформить зак<span class="stress">а</span>з (bit formal, used for online shopping)<br>
      сделать зак<span class="stress">а</span>з (restaurant)<br><br>
      <span class="sickle">☭</span> Ways to order food at a restaurant. Russians like to add добрый день and/or пожалуйста.<br>
      -Дайте пожалуйста вот это/вот хлеб/вот этот [food item].<br>
      -Здравствуйте, можно мне, пожалуйста, одну б<span class="stress-y">у</span>лочку. (see img below)<br>
      -[any of the above] вот это *pointing at it through the glass<br>
      -Можно мне эту б<span class="stress-y">у</span>лку, пожалуйста.<br>
      -Мне вот такую б<span class="stress-y">у</span>лочку.<br> (probably adds a bit more specification on the kinda of bun you want)
      -Малччик, [name of dish] нам принеси.<br>
      -Я бы хотел [name of dish].`,
      inflection: `<span class="aspect">несов:</span> зак<span class="stress">а</span>зывать <span class="aspect">сов:</span>заказ<span class="stress">а</span>ть`,
      russianLinks: [
      { char: 'заказывать', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D0%BA%D0%B0%D0%B7%D1%8B%D0%B2%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Будь (так) добр/люб<span class="stress">е</span>зен, .... <span class="esp">Podría ser tan amable de...?</span><br>
      люб<span class="stress">е</span>зен/люб<span class="stress">е</span>зна/люб<span class="stress">е</span>зны is the most formal option; used with strangers, officials, or in writing.<br>
      Another way to phrase it is Не мог бы ты...?`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `<u>По</u> интонации в конце уже стало понятно, что ей стало понятно, <u>какой он тупой</u> — она прямо так и говорит "да лаааднооо". <span class="esp">Por la entonación al final se ve que ella se da cuenta lo tonto que es. Ella literalmente es como "(Es) en serio??"</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `你这样很好<br>
      <span class="pinyin">nǐ zhè yàng hěn hǎo</span><br>
      <span class="esp">Estás bien como eres (físicamente) / Está bien cómo lo estás haciendo. / Cómo lo estás haciendo, vas bien.</span>`,
      handwritten: `你这样很好`,
      traditional: `你這樣很好`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `漂亮<br>
      <span class="pinyin">piàoliàng</span><br>
      <span class="esp">bonita, hermosa</span>`,
      handwritten: `漂亮`,
      traditional: `漂亮`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `但是就这几年<br>
      <span class="pinyin">dànshì jiù zhè lǐ nián</span><br>
      <span class="esp">Pero es (apenas) en estos últimos años</span><br><br>
      <span class="gold">就</span> here means "just/only/as few as" emphasizing that a quantity or amount is small or limited. So, the sentence above can be translated as "Pero <u>solamente</u> / Pero <u>es (solo)</u> en estos (últimos) años". It can go with 只, or be replaced by it, but 就 is more casual/informal.<br>
      <span class="circle-word">幻</span> 就只剩下这一个了! <span class="pinyin">jiùzhǐ shèngxià zhè yīgè le</span> <span class="esp">Solamente queda uno!</span> <span class="circle-word">仙</span> 就我一个人 <span class="esp">Soy el único / Solo quedo yo.</span>`,
      handwritten: `但是就这几年`,
      traditional: `但是就這幾年`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `剩下 vs. 剩<br>
      <span class="pinyin">shèngxià vs. shèng</span><br>
      <span class="esp">quedar; faltante</span><br><br>
      When used as a verb, 剩下 or just 剩 are used. When used as an adjective, the right way is 剩下的<br>
      <span class="circle-word">福</span> 全部都吃完, 别剩下 / 別剩 <span class="pinyin">quánbù dōu chī wán, bié shèngxià</span> <span class="esp">Cómaselo todo, no deje sobrados.</span> <span class="unpack">⟨WHERE</span> 全部 entire/whole; 完 finish (doing sth)<span class="unpack">⟩</span> <span class="circle-word">寿</span> 班里就剩下我了 / 班里就剩我了 <span class="pinyin">bān lǐ jiù shèng(xià) wǒ le</span> <span class="esp">Sólo quedé yo en la clase.</span> <span class="circle-word">康</span> 剩下的我来做吧 <span class="pinyin">shèngxiàde wǒ lái zuò ba</span> <span class="esp">Yo hago el restante/lo que falta.</span> <span class="unpack">⟨WHERE</span> 来 adds a sense of stepping up, volunteering, or taking initiative — without it, it sounds like a dry general fact; 吧 adds a sense of suggestion or offer.<span class="unpack">⟩</span>`,
      handwritten: `剩下 vs. 剩`,
      traditional: `剩下 vs. 剩`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `не ш<span class="stress">и</span>бко <span class="esp">no ser muy, no ser particularmente X, no ser exactamente X</span><br>
      Its negative form is far more common than the positive шибко, and it's used for a slightly ironic or dismissive tone. Even though не шибко is used, it may still have a stylistically odd feel because it's associated with older literature or regional speech, so не очень and не слишком are the go-to alternatives. Besides, шибко means "fast/quickly" in old literature.<br>
      <span class="star">☆</span> Да она тоже не шибко умная. <span class="esp">Pero ella tampoco es que sea muy inteligente.</span> <span class="star">☦</span> Дом был не шибко болшим. <span class="esp">La casa no era realmente grande.</span> <span class="star">☆</span> Он не шибко умён. <span class="esp">Él no es muy inteligente.</span>`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `раз <span class="esp">ya que..., si (pasó así), como (pasó/pasa así), puesto que...</span><br>
      <span class="star">☆</span> Да она тоже не шибко умная, раз не могла ему сказать прямо. <span class="esp">Pero ella tampoco es que sea muy inteligente — si no pudo decirle de frente/de una.</span> <span class="star">☦</span> Раз пришёл, оставайся. <span class="esp">Ya que vino, quédese.</span> <span class="star">☆</span> Раз так — я ухож<span class="stress-y">у</span>. <span class="esp">Si es así, me voy.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `完了 vs. 好了<br>
      <span class="pinyin">wánle vs. hǎole</span><br>
      <span class="esp">terminar (de hacer algo); hecho</span><br><br>
      They're interchangeable in most cases, even though there's a certain regional preferences or distinction. <span class="gold">完了</span> seems to express something is fully done regardless of the quality or thoroughness, while <span class="gold">好了</span> conveys not only completion but also meeting some sort of quality expectation.<br>
      <span class="circle-word">风</span> 写完了 / 写好了 <span class="pinyin">xiě wánle / xiě hǎole<span> <span class="esp">Terminé de hacer la tarea.</span> <span class="unpack">⟨WHERE</span> 写完了 is preferred in certain regions<span class="unpack">⟩</span> <span class="circle-word">中</span> 我们没吃完 <span class="esp">No terminamos de comer/No comimos todo.</span> <span class="unpack">⟨WHERE</span> 没 cancels 了; Hinative users say using either 完 or 好 is totally fine, but another user says it's incorrect — I think it's fine, but 好 adds that "done carefully and meticulously" flavour when needed.<span class="unpack">⟩</span>`,
      handwritten: `完了 vs. 好了`,
      traditional: `完了 vs. 好了`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `漂亮 vs. 美丽<br>
      <span class="pinyin">piàoliàng vs. měilì</span><br>
      <span class="esp">bonita, hermosa</span> (apariencia) <span class="esp">; bonito, bien hecho</span><br><br>
      Both words are used to describe, view, flowers, etc. The frequency of use of both options is almost the same. Apparently, <span class="gold">漂亮</span> is more used in spoken Chinese to describe people's appearance and say something was well done, and <span class="gold">美丽</span> for scenes, but they're quite interchangeable. Neither is used for men, they're for women, but 漂亮 is also for kids (boys and girls). 美丽 has a heavier weight of 'beauty' and a deeper nonmaterialistic quality.<br>
      <span class="circle-word">悟</span> 你很漂亮 <span class="circle-word">铸</span> 这间房子很漂亮/美丽 <span class="pinyin">zhèjiān fángzi hěn piàoliàng/měilì</span> <span class="esp">Esta casa es hermosa.</span> <span class="unpack">⟨WHERE</span> 间 classifier for rooms<span class="unpack">⟩</span> <span class="circle-word">鼎</span> 今天我的心请很不美丽 <span class="pinyin">jīntiān wǒ de xīnqíng hěn bù měilì</span> <span class="esp">Hoy estoy de mal humor.</span> <span class="unpack">⟨WHERE</span> 心情 mood<span class="unpack">⟩</span> <span class="circle-word">末</span> 漂亮的进球 <span class="pinyin">piàoliàng de jìnqiú</span> <span class="esp">Qué golazo!</span> <span class="circle-word">本</span> 漂亮! <span class="esp">Bien! / Uy, qué jugada!</span> (=when a player does a nice trick in sports or videogames) <span class="circle-word">终</span> 美丽的风景 <span class="pinyin">měilì de féngjǐng</span> <span class="esp">Un lindo paisaje.</span> <span class="circle-word">光</span> 做得漂亮 <span class="esp">Bien hecho!</span> <span class="circle-word">露</span> 她的心灵很美丽 <span class="pinyin">tā de xīnlíng hěn měilì</span> <span class="esp">Ella tiene un corazón inmenso.</span>`,
      handwritten: `漂亮 vs. 美丽`,
      traditional: `漂亮 vs. 美麗`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `ходить вокр<span class="stress-y">у</span>г да <span class="stress">о</span>коло <span class="esp">andar con rodeos</span><br>
      = Изб<span class="stress">е</span>гать точного ответа.<br>
      <span class="star">☆</span> Она не могла ему сказать прямо, а ходила вокруг да около с намёками (м. намёк). <span class="esp">No fue capaz de decirle de frente y andaba con vueltas e indirectas.</span> <span class="star">☦</span> Не буду ходить вокруг да около... Я встретила мужчину. <span class="star">☆</span> Пол<span class="stress">и</span>тик пытался ходить вокруг да около во время интервью.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Да в целом если он тупой, <u>почему бы не</u> снять прикольный вид<span class="stress">о</span>сик?<br>
      <span class="esp">Pues igual si él es un bobo, por qué no grabar un video chistoso?</span><br><br>
      <span class="sickle">☭</span> It seems like да adds that flavour of "well / I mean" according to AI. My take is that да in the example above can be replaced by но.<br>
      Meanings of да:<br>
      -In an exasperated tone, it essentially has that "oh come on" flavour, similar to "Noo" in Spanish.
      -To replace "and" (probably a bit uncommon) and "but", as in "Дед да баба" (=un viejo y una vieja), and "Маленький, да уд<span class="stress">а</span>ленький" (=pequeño pero peligroso).<br>
      -To express empowerment of a statement, similar to "usted <u>sí (que)</u>... For example, "да у тебя ков<span class="stress">и</span>д!" "usted sí (que) tiene covid!". Another example is "Да ты врун!" = "Usted sí es mentiroso!"<br>
      -Similarly to the usage above, one can say "Да ты просто социальный паразит" = "Usted lo que es es un parásito social"
      -Many times it's a "pues" or "entonces" or "vos...", like for example, "Да ты издев<span class="stress">а</span>ешься  что ли????" = "Vos me lo estás diciendo en serio? / Usted lo que está es jodiendo (=kidding me)"<br><br>
      <span class="sickle">☭</span> Так is used in a similar way when expressing "well / I mean", but так is a bit more explanatory, while да feels slightly more dismissive or impatient. Depending on the context, it may be translated as "igual / de todas maneras". Like, "Так не её квартира, очевидно." = "Igual no es su apartamento obviamente"`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `这个play打得漂亮 | 这球打的漂亮<br>
      <span class="pinyin">zhègè</span> play <span class="pinyin">dǎ de piàoliàng | zhège qiúdǎ de piàoliàng<span><br>
      <span class="esp">Qué jugada más bonita. | Fue un muy buen tiro.</span>`,
      handwritten: `这个play打得漂亮 | 这球打的漂亮`,
      traditional: `這個Play打得漂亮 | 這球打的漂亮`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `我的生活很精彩 or 我的生活很多彩<br>
      <span class="pinyin">wǒ de shēnghuó hěn jīngcǎi</span> or <span class="pinyin">...duōcǎi</span><br>
      <span class="esp">Tengo una vida maravillosa</span><br><br>
      <span class="gold">精彩</span> = wonderful<br>
      <span class="gold">多彩</span> = colorful`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `Ways to say "bien" other than 好:
      🧧 挺好的 <span class="pinyin">tǐng hǎo de</span> is "quite good" = "bastante bien"<br>
      🧧 还行 <span class="pinyin">háixíng</span> or 还可以 <span class="pinyin">háikěyǐ</span> are the equivalent of "ok/not too bad", like, just average or tolerable = bien, ahí, pasable<br>
      🧧 牛逼 (can come across as vulgar) <span class="pinyin">níubī</span> = amazing, that was sick, bad-ass = qué chimba!<br>
      <span class="circle-word">般</span> 你也太牛逼了, 中文考试得了100分 <span class="pinyin">nǐ yě tài níubī le, zhōngwén kǎoshì dé le yībǎi fēn</span> <span class="esp">Qué chimba/Usted es demasiado bueno, sacó 100 en el examen de chino.</span> <span class="circle-word">善</span> 牛逼! 你还懂英语啊 <span class="pinyin">níubī, nǐ hái dǒng yīngyǔ a</span> <span class="esp">Qué chimba! Hasta sabe inglés.</span><br>
      <span class="gold">也太 + adj. + 了(吧)</span> is a structure to mean "too, extremely"`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: 'Reddit post', url: 'https://www.reddit.com/r/ChineseLanguage/comments/z9793p/5_ways_to_say_good_in_chinese_other_than_hao/' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">wrapping paper / gift wrap</span> ☜ <span class="esp">papel regalo</span><br>
      "Wrapping paper" is more used according to Ngram.<br>
      <span class="skull">☠︎︎</span> <span class="example">Which brand has the best quality wrapping paper?</span>`,
      englishImages: [
      'https://resourceboy.com/wp-content/uploads/2025/09/wrapping-paper-box-mockup-1.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">dead-on</span> ☜ = completely accurate, exact, or precisely on target.<br>
      <span class="skull">☠︎︎</span> <span class="example">His impersonation of the president was dead-on.</span> <span class="skull">☠︎︎</span> <span class="example">You're dead-on right about that estimate.</span> <span class="skull">☠︎︎</span> <span class="example">She got the answer dead-on.</span> <span class="skull">☠︎︎</span> <span class="example">You're dead on!</span> (=you're completely right!)`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">bajón</span> ☜<br>
      <span class="title">letdown</span> (emotional — disappointment)<br>
      <span class="title">downer</span> (emotional)<br>
      <span class="title">come-down</span> (sobering up from the effects of alcohol, a drug, or an intense rush)<br>
      <span class="title">crash</span> (energy)<br>
      <span class="title">slump</span> (sales, performance, emotional, energy)<br>
      <span class="title">downturn</span> (business, sales, economy)<br>
      <span class="skull">☠︎︎</span> <span class="example">After the party, I had a come-down.</span> <span class="skull">☠︎︎</span> <span class="example">That comment was a real downer.</span> <span class="skull">☠︎︎</span> <span class="example">I crashed after lunch / I hit a slump after lunch</span> <span class="skull">☠︎︎</span> <span class="example">The team had a slump in the second half.</span> <span class="skull">☠︎︎</span> <span class="example">I had a huge lunch and now I'm crashing.</span> <span class="esp">Comí muchísimo y ahora estoy que me muero de sueño.</span> <span class="skull">☠︎︎</span> <span class="example">I'm coming down from that joint.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">agotar el tema antes de pasar a otro</span> ☜<br>
      - to exhaust the topic before moving on to the next one.<br>
      - to cover the topic thoroughly before moving on.<br>
      - to beat the topic to death before switching. (informal)<br>
      - to fully explore the topic before moving forward.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `черн<span class="stress">и</span>ла<br>
      Склоняется по мн. ч.; ед. ч. не используется.<br>
      <span class="star">☆</span> Как начать рисовать чернилами.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://preview.free3d.com/img/2014/11/2154253914461964071/mcq86xc8.jpg',
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Найти другого идиота — не сложно, <u>а вот</u> снять годный контент... <span class="esp">Encontrar a otro idiota no es difícil, pero crear buen contenido...</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `но не цен<span class="stress">о</span>й + род. п. <span class="esp">pero no a cambio de, pero no a costa de...</span><br>
      Apparently, this and similar phrases only work with nouns, not actions.<br>
      <span class="star">☆</span> Но не ценой же сожжённой квартиры. <span class="esp">Pero no a cambio de que el apartamento quede incendiado.</span> <span class="star">☦</span> Но не ценой своих пр<span class="stress">и</span>нципов. <span class="esp">Pero no a costa de tus principios.</span> <span class="star">☆</span> Мир возм<span class="stress">о</span>жен, но не ценой интересов страны. <span class="esp">La paz es posible, pero no a costa de los intereses del país.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `черт<span class="stress">и</span>ть <span class="esp">dibujar, trazar</span><br>
      This sounds technical, but pops up in conversation when needed. Usually when talking about graphs, geometrical shapes, schemes, etc. Things you can чертить:
      -чертить чертёж <span class="esp">dibujar un plano</span><br>
      -чертить схему <span class="esp">dibujar un esquema</span><br>
      -чертить план <span class="esp">dibujar un plano (de una casa)</span><br>
      -черить график <span class="esp">Trazar una gráfica</span><br>
      -чертить карту <span class="esp">Trazar un mapa</span><br>
      -чертить по лин<span class="stress">е</span>йке треуг<span class="stress">о</span>льники в тетради.<br><br>
      It can also be draw lines freely on any surface:<br>
      -чертить на песк<span class="stress">е</span> (м. пес<span class="stress">о</span>к), по воздухе, на доске, на снегу, на столе...`,
      inflection: `<span class="aspect">несов:</span> черт<span class="stress">и</span>ть <span class="aspect">сов:</span> начерт<span class="stress">и</span>ть`,
      russianLinks: [
      { char: 'чертить', url: 'https://ru.wiktionary.org/wiki/%D1%87%D0%B5%D1%80%D1%82%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `неприв<span class="stress">ы</span>чно <span class="esp">inusual, poco común</span><br>
      <span class="star">☆</span> Непривычно, что я пью чай с молоком. <span class="esp">Es muy raro que yo tome té con leche.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `осознать <span class="esp">darse cuenta, comprender, ser consciente de</span><br>
      <span class="star">☆</span> Прям почувствовал, как она осознала, что будет дальше. <span class="esp">Ahí mismo sentí que se dio cuenta de qué iba a pasar.</span> <span class="star">☦</span> Только сейчас я осознал тот факт, что... <span class="esp">Apenas ahora vengo a ser consciente del hecho de que...</span> <span class="star">☆</span> Они осознали, в чём заключается учение Иисуса Христа. <span class="esp">Comprendieron cuál era la enseñanza de Jesucristo.</span> <span class="star">☦</span> Осознал, как устроена вселенная.`,
      inflection: `<span class="aspect">несов:</span> осознав<span class="stress">а</span>ть <span class="aspect">сов:</span> осозн<span class="stress">а</span>ть`,
      russianLinks: [
      { char: 'осознать', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D1%81%D0%BE%D0%B7%D0%BD%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `смотря <span class="esp">dependiendo de</span><br>
      <span class="star">☆</span> Смотря что считать свиданиями. <span class="esp">Dependiendo de qué se considera una cita.</span> <span class="star">☦</span> Смотря с какой стороны посмотреть. <span class="star">☆</span> Смотря как всё пойдёт. <span class="esp">Dependiendo de cómo vaya todo.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `还<br>
      <span class="pinyin">hái</span><br>
      <span class="esp">todavía; incluso, hasta</span><br><br>
      <span class="circle-word">符</span> 你还会弹吉他? <span class="pinyin">nǐ hái huì tán jítā</span> <span class="esp">Hasta guitarra sabe tocar?</span> <span class="circle-word">圆</span> 她还去过俄罗斯 <span class="pinyin">tā hái qù guò éluósī</span> <span class="esp">Ella hasta ha ido a Rusia.</span> <span class="circle-word">道</span> 我累了, 还没吃饭 <span class="pinyin">wǒ lèi le, hái méi chīfàn<span> <span class="esp">Estoy cansado, y encima no he comido nada.</span>`,
      handwritten: `还`,
      traditional: `還`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: '俄罗斯', url: 'https://forvo.com/search/%E4%BF%84%E7%BD%97%E6%96%AF/' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `这几年<br>
      <span class="pinyin">zhè jǐ nián</span><br>
      <span class="esp">estos (últimos) años</span><br><br>
      <span class="circle-word">天</span> 这几年我存了些钱 <span class="pinyin">zhè jǐ nián wǒ cún le xiē qián</span> <span class="esp">He ahorrado algo de dinero estos años.</span><br>
      🧧 There's a formal version of this, which is 近几年 <span class="pinyin">jìn jǐ nián</span>, and it's normally used for more serious things, like describing social phenomena.`,
      handwritten: `这几年`,
      traditional: `這幾年`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `难<br>
      <span class="pinyin">nán</span><br>
      <span class="esp">difícil</span><br><br>
      To say "me cuesta/me es difícil", use 我很难 + verb.<br>
      <span class="circle-word">命</span> 我觉得中文其实没有那么难 <span class="pinyin">wǒ juéde zhōngwén qíshí méi yǒu nàme nán</span> <span class="esp">Creo que el chino no es tan difícil, la verdad</span> <span class="unpack">⟨WHERE</span> 其实 actually; 难 difficult/difficulty<span class="unpack">⟩</span> <span class="circle-word">德</span> 我很难有这种感觉 <span class="pinyin">wǒ hěn nán zhèzhǒng gǎnjué</span> <span class="esp">Se me dificulta sentirme así.</span> <span class="or">or</span> <span class="esp">Me es difícil tener esa sensación.</span> <span class="circle-word">易</span> 这话题怎么这么难啊? <span class="pinyin">zhè huàtí zěnme zhème nán a?</span> <span class="esp">Pero este tema por qué es tan difícil?</span> <span class="circle-word">性</span> 天哪这个游戏很难 <span class="pinyin">tiānna zhègè yóuxì hěn nán</span> <span class="esp">Ay dios mío, este juego es todo difícil.</span><br>
      🧧 There's 困难 <span class="pinyin">kùnnán</span> with the same meaning, but it's formal. Also, 困难 is the noun (=difficulty), while 难 is only an adjective.`,
      handwritten: `难`,
      traditional: `難`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `дело не в + пред. п. <span class="esp">no se trata de..., no es un tema de..., no es de...</span><br>
      <span class="star">☆</span> Да тут не в возрасте дело, а человек долбоёб. <span class="esp">En este caso no es por la edad, es que el man es una güeva.</span> <span class="star">☦</span> Дело не в нём. <span class="esp">No se trata de él.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `изоб<span class="stress">и</span>лие <span class="esp">abundancia</span><br>
      <span class="star">☆</span> Закон изобилия <span class="esp">La ley de la abundancia</span> <span class="star">☦</span> Изобилие фруктов = фрукты в изобилии <span class="star">☆</span> Мне не пришлось искать, так как деревья той породы росли здесь в изобилии. <span class="esp">No tuve que buscarlo, ya que aquí crecían árboles de esa especie en abundancia.</span><br><br>
      <span class="sickle">☭</span> This is a рог изобилия = cornucopia:`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://thumbs.dreamstime.com/b/beautifully-arranged-cornucopia-brimming-assorted-fruits-vegetables-bread-displayed-wooden-table-capturing-333486275.jpg',
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `для начала <span class="esp">para empezar, primero</span><br>
      <span class="star">☆</span> Рецепт бы <u>хотя бы</u> для начала посмотрел. <span class="esp">Hubiera <u>al menos</u> visto una receta primero/para empezar.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `общ<span class="stress">е</span>ственный <span class="esp">público</span><br>
      <span class="star">☆</span> Мы были в общественном парке.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `бес<span class="stress">е</span>дка <span class="esp">caseta, quiosco (en un parque)</span><br>
      <span class="star">☆</span> В летний вечер мы решили поужинать в беседке. <span class="esp">En una tarde veraniega/de verano, decidimos cenar en un kiosko.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://ruspark.ru/upload/iblock/a05/6uklwi9emnzer4wu4guhfmvd0jwp2ypm.jpg',
      'https://bilet.mos.ru/upload/newsfeed/afisha/508a40a20be85d7568a2d20d58e859e0/share-photo-19233895955.jpg'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `пережд<span class="stress">а</span>ть дождь <span class="esp">escampar</span><br>
      <span class="star">☆</span> Переждал дождь под д<span class="stress">е</span>ревом. <span class="esp">Escampé debajo de un árbol.</span>`,
      inflection: `<span class="aspect">несов:</span> пережид<span class="stress">а</span>ть <span class="aspect">сов:</span> пережд<span class="stress">а</span>ть`,
      russianLinks: [
      { char: 'пережидать', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%B5%D1%80%D0%B5%D0%B6%D0%B8%D0%B4%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `несколько (a bit more formal) <span class="esp">algo, un poco</span><br>
      <span class="star">☆</span> Он был несколько удивлён. <span class="esp">Estuvo un poco sorprendido.</span> <span class="star">☦</span> Это решение в<span class="stress">ы</span>глядело несколько странно. <span class="esp">La decisión pareció un poco extraña.</span>`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `ор<span class="stress">е</span>х <span class="esp">nuez</span><br>
      минд<span class="stress">а</span>ль <span class="esp">almendra</span><br>
      ар<span class="stress">а</span>хис <span class="esp">maní</span><br>
      к<span class="stress">е</span>шью <span class="esp">marañón</span> (fig. 1)<br>
      грецкий ор<span class="stress">е</span>х <span class="esp">nuez de nogal</span> (fig. 2)<br>
      фист<span class="stress">а</span>шка <span class="esp">pistacho</span><br>
      бразильский ор<span class="stress">е</span>х <span class="esp">nuez de Brasil</span><br>
      фунд<span class="stress-y">у</span>к <span class="esp">avellana</span> (fig. 3)<br>
      пек<span class="stress">а</span>н <span class="esp">nuez pecana</span> (fig. 4)`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBwo7pBokQgaTLIvb7eK44q1qP2Uv5ei7cuLLhmYeFMMqcKrYamy9EyY17&s=10',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdEZZQWmhw85yQmIWb6N8JHUUvYEi-6PxpAci4CAoYfyxeOQsWrTJZCrc&s=10',
      'https://ecofood.in.ua/image/cache/catalog/i/pg/po/d740496f0afe8b6d832882c1e4b55798-800x800.jpg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCWu5z5jiA1ux5yT7O5rvCxP9f45vmSav-8HHzU7DLU5547nQk2-p0gWhs&s=10',
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `(А) я еб<span class="stress-y">у</span>, (что ли)? = Я не еб<span class="stress-y">у</span> <span class="esp">Y yo qué putas voy a saber? / No tengo ni puta idea</span><br>
      <span class="star">☆</span> Я не ебу, как такую картошку готовить. <span class="esp">No tengo ni puta idea cómo cocinar esas papas.</span><br>
      <span class="sickle">☭</span> Saying "Я не ебу эту тёлку" may mean "Yo no me estoy culiando a esa vieja", but in the right context, it means "No entiendo a esa vieja".`,
      inflection: `<span class="aspect">несов:</span> еб<span class="stress">а</span>ть`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: 'ебать', url: 'https://ru.wiktionary.org/wiki/%D0%B5%D0%B1%D0%B0%D1%82%D1%8C' },
      { char: 'That "girl and her grandpa" story', url: 'https://www.reddit.com/r/russian/comments/jccy6z/magic_of_the_russian_language/' },
      { char: 'Uses of ебать', url: 'https://www.reddit.com/r/russian/comments/i8ajbt/about_%D0%B5%D0%B1%D0%B0%D1%82%D1%8C_and_all_its_meanings/' },
      ],
    },
    {
      chinese: `决定<br>
      <span class="pinyin">juédìng</span><br>
      <span class="esp">decisión</span><br><br>
      <span class="circle-word">学</span> 我很难做出一个决定 <span class="pinyin">wǒ hěn nán zuòchū yī gè juédìng</span> <span class="esp">Me cuesta llegar una decisión.</span> <span class="unpack">⟨WHERE</span> 做决定 is the process of making a decision, and 做出决定 is "arriving at a decision"<span class="unpack">⟩</span>`,
      handwritten: `决定`,
      traditional: `決定`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `真的<br>
      <span class="pinyin">zhēnde</span><br>
      <span class="esp">en serio, de verdad; sí? / en serio?</span><br><br>
      <span class="circle-word">物</span> 我告诉你的那个故事是真的 <span class="pinyin">wǒ gàosù nǐ de nàgè gùshì shì zhēnde</span> <span class="esp">La/Esa historia que yo le conté es en serio.</span> <span class="circle-word">鼎</span> 那部电影真的很好看 <span class="pinyin">nàbù diànyǐng zhēnde hěn hǎo kàn</span> <span class="esp">Esa película en serio que es muy buena.</span> <span class="circle-word">吾</span> 真的? <span class="or">or</span> 真的吗? <span class="esp">En serio? / Sí?</span> <span class="circle-word">有</span> 我真的不喜欢他 <span class="esp">En serio él no me gusta.</span><br>
      🧧 The last example may translate "En realidad, no me gusta" as well, like "contrary to what you think, I don't like him", but it may be preferrable to use 其实 for this meaning.`,
      handwritten: `真的`,
      traditional: `真的`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `一定要<br>
      <span class="pinyin">yīdìngyào</span><br>
      <span class="esp">tener que, tener la obligación de...</span><br>
      <span class="circle-word">無</span> 你一定要看 <span class="esp">Tiene que vérsela [la película].</span>`,
      handwritten: `一定要`,
      traditional: `一定要`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Там восемь-девять вечера <u>где-то вот так</u>. <span class="esp">Y eran por ahí las 8 o 9.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `как раз <span class="esp">justo, justamente, preciso, precisamente</span><br>
      <span class="star">☆</span> —Слушай, а ты так и не общался с ним? —А он как раз мне вчера звонил. <span class="esp">—Oiga, y nada que habla con él? —Preciso ayer me llamó.</span> <span class="star">☦</span> Там восемь-девять вечера где-то вот так, и мы как раз чуть дольше девяти задерж<span class="stress">а</span>лись. <span class="esp">Eran por ahí las 8 o 9 de la noche, y nos demoramos apenas (=precisamente) pasadas las 9.</span> <span class="star">☆</span> Как раз поэтому надо торопиться. <span class="esp"><u>Por eso (mismo)</u> hay que correrle.</span> <span class="star">☆</span> Вечером как раз придёт Дима. <span class="esp">Preciso viene Dmitriy en la tarde/noche.</span> <span class="star">☦</span> —Как рубашка? —Как раз. <span class="esp">—Qué tal la camisa. —Apenas es.</span> <span class="star">☆</span> Как раз об этом хотел спросить. <span class="esp">Preciso/Justo le iba a preguntar sobre eso.</span> <span class="star">☦</span> Я как раз выходил, когда... <span class="esp">Preciso/Justo estaba saliendo cuando...</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `задерж<span class="stress">а</span>ться <span class="esp">quedarse más tiempo, tenerse que quedar, demorarse, tenerlo a uno parado el trancón</span><br>
      <span class="star">☆</span> Мы чуть дольше девяти задержались. <span class="esp">Nos quedamos (=neutral) / demoramos (=be delayed, held up) hasta un poquito más de las 9.</span> <span class="star">☦</span> Мне пришлось задержаться <span class="or">или</span> Я задерживаюсь на работе. <span class="esp">Me tengo que quedar en el trabajo.</span> <span class="star">☆</span> Поезд задержался в пути. <span class="esp">El tren se demoró en el camino.</span> <span class="star">☦</span> Ещё не пришёл, он задерживается. <span class="esp">Todavía no ha llegado, se está demorando.</span> <span class="star">☆</span> Я здесь не задерж<span class="stress-y">у</span>сь. Я тут на пару дней. <span class="esp">No me voy a quedar mucho tiempo aquí. Estoy acá por un par de días.</span> <span class="star">☦</span> Поезд задерживается. <span class="esp">El tren se está demorando.</span><br>
      <span class="sickle">☭</span> There's the fixed idiomatic expression "Ты здесь не зад<span class="stress">е</span>ржишься" = "Ud. no va a durar mucho acá" as a hostile warning or dry fact.`,
      inflection: `<span class="aspect">несов:</span> зад<span class="stress">е</span>рживаться <span class="aspect">сов:</span> задерж<span class="stress">а</span>ться`,
      russianLinks: [
      { char: 'задержаться', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D0%B4%D0%B5%D1%80%D0%B6%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `р<span class="stress">е</span>жет слух <span class="esp">chirría en los oídos, machaca el oído</span><br>
      Said about a sound, word, voice or speech that sounds unpleasant, harsh, or wrong.<br>
      <span class="star">☆</span> Это режет мне слух. <span class="star">☦</span> У меня называют в семье, всегда режет слух. <span class="esp">Así me llaman en la familia, siempre me chirría los oídos.</span> <span class="star">☆</span> Кофе: он или оно? Можно и так и так, но "оно" всё равно режет слух.`,
      inflection: `<span class="aspect">несов:</span> р<span class="stress">е</span>зать`,
      russianLinks: [
      { char: 'резать', url: 'https://ru.wiktionary.org/wiki/%D1%80%D0%B5%D0%B7%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: `最 / 最不<br>
      <span class="pinyin">zuì</span><br>
      <span class="esp">el más / menos (superlativo)</span><br><br>
      <span class="circle-word">吾</span> 这是我见过最大的狗 <span class="pinyin">zhè shì wǒ jiàn guò zuì dà de gǒu<span> <span class="esp">Es el perro más grande que he visto.</span> <span class="circle-word">無</span> 世界上最大的国家 <span class="pinyin">shìjiè shàng zuì dà de guójiā</span> <span class="esp">El país más grande del mundo</span> <span class="unpack">⟨WHERE</span> 世界上 in the world<span class="unpack">⟩</span> <span class="circle-word">有</span> 最好的例子 <span class="pinyin">zuì hǎo de lìzi</span> <span class="esp">El mejor ejemplo.</span> <span class="circle-word">凹</span> 最好再问一次 <span class="pinyin">zuìhǎo zài wèn yīcì</span> <span class="esp">Mas vale preguntar de nuevo.</span> <span class="unpack">⟨WHERE</span> 再 again<span class="unpack">⟩</span> <span class="circle-word">浅</span> 秋天你最好来北京 <span class="or">or</span> 你最好秋天来北京 <span class="pinyin">qiūtiān nǐ zuìhǎo lái běijīng</span> <span class="esp">Es mejor (=más te vale) que vengas a Pekín en otoño.</span> <span class="circle-word">残</span> 秋天是来北京最好的时候 <span class="pinyin">qiūtiān shì lái běijīng zuìhǎo de shíhou</span> <span class="esp">Otoño es el mejor tiempo para venir a Pekín.</span> <span class="circle-word">贱</span> 最美的国家 <span class="pinyin">zuìměi de guójiā</span> <span class="esp">El país más hermoso.</span> <span class="circle-word">人</span> 我最喜欢苹果(了) <span class="pinyin">wǒ zuì xǐhuān píngguǒ (le)</span> <span class="esp">Me gustan más las manzanas (=son lo que más me gusta)</span> <span class="unpack">⟨WHERE</span> 了 in opinion statements makes them sound more committed, like "definitely/for sure"<span class="unpack">⟩</span> <span class="circle-word">魂</span> 她是我们之中最高的 <span class="pinyin">tā shì wǒmen zhīzhōng zuìgāo de</span> <span class="esp">De nosotras ella es la más alta.</span> <span class="unpack">⟨WHERE</span> 之中 among<span class="unpack">⟩</span> <span class="circle-word">魄</span> 我最喜欢的音乐是摇滚和金属 <span class="pinyin">wǒ zuì xǐhuān de yīnyuè shì yáogǔn hé jīnshǔ</span> <span class="esp">La música que más me gusta es el rock y el metal.</span> <span class="circle-word">灵</span> 我只能买到最便宜的那个 <span class="pinyin">wǒ zhǐ néng mǎidào zuì piányi de nàge</span> <span class="esp">Solo pude conseguir lo más barato.</span> <span class="circle-word">律</span> 你去过最不友好的国家是哪个? <span class="pinyin">nǐ qù guò zuìbù yǒuhǎo de guójiā shì něge?</span> <span class="esp">Cuál ha sido el país menos amigable que ud. haya ido?</span>`,
      handwritten: `最`,
      traditional: `最`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `выгон<span class="stress">я</span>ть <span class="esp">sacar, echar</span><br>
      <span class="star">☆</span> Подожди здесь, пока я в<span class="stress">ы</span>гоню/вывожу свою машину. <span class="esp">Espere aquí mientras saco el carro.</span> <span class="star">☦</span> Меня в<span class="stress">ы</span>гнали из дома/из школы/из страны/с работы. <span class="star">☆</span> В<span class="stress">ы</span>гнать ученика из урока за плохое поведение. <span class="esp">Sacar a un estudiante de la clase por mala conducta.</span> <span class="star">☦</span> И мы чуть дольше девяти задерж<span class="stress">а</span>лись, и нас приехали оттуда выгонять, короче. <span class="esp">Nos quedamos más tiempo un poquito más de las 9, y pues vinieron para sacarnos de ahí.</span>`,
      inflection: `<span class="aspect">несов:</span> выгон<span class="stress">я</span>ть <span class="aspect">сов:</span> в<span class="stress">ы</span>гнать`,
      russianLinks: [
      { char: 'выгнать', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D1%8B%D0%B3%D0%BD%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `кв<span class="stress">а</span>дрик <span class="or">или</span> квадроц<span class="stress">и</span>кл<br>
      <span class="star">☆</span> Просто приехали на кв<span class="stress">а</span>дриках два к<span class="stress">о</span>па и сказали, что всё, ребят. <span class="esp">Simplimente vinieron dos polícias en cuatrimotos a decirnos, "listo, muchachos, ya".</span> <span class="unpack">⟨WHERE</span> коп is exclusively a cop in the U.S., and it'd sound wrong to mean a local Russian policeman.<span class="unpack">⟩</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://lalafo.kg/_next/image?url=https%3A%2F%2Fimg5.lalafo.com%2Fi%2Fposters%2Fapi%2F8e%2F0f%2F43%2F6eb446537843014e8a4b7b9c0f.jpeg&w=384&q=75',
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `разбир<span class="stress">а</span>ться <span class="esp">entender, comprender, desenvolverse; lidiar (con), resolver (un problema)</span>; descubrir (=find out)<br>
      In the sense of understanding sth, it can mean knowing the problem OR trying to understand the subject; but another Reddit user says разбираться с чем-то (not в чём-то) would be more appropriate in the latter scenario.<br>
      <span class="star">☆</span> Разбираюсь в этой теме. <span class="esp">Yo conozco de este tema.</span> <span class="star">☦</span> Я пытаюсь разобраться в математике. <span class="esp">Intento comprender las matemáticas</span> <span class="star">☆</span> Нам нужно разобраться с жалобами. <span class="esp">Tenemos que lidiar con las quejas.</span> <span class="star">☦</span> Разобраться с проблемой. <span class="esp">Lidiar con/Tratar de resolver un problema.</span> <span class="star">☆</span> Мы разобрались, Петя случайно взял чужой карандаш. <span class="esp">Ya lo descubrimos/resolvimos, Petya cogió por accidente el lápiz de otra persona.</span>`,
      inflection: `<span class="aspect">несов:</span> разбир<span class="stress">а</span>ться <span class="aspect">сов:</span> разобр<span class="stress">а</span>ться`,
      russianLinks: [
      { char: 'разбираться', url: 'https://ru.wiktionary.org/wiki/%D1%80%D0%B0%D0%B7%D0%B1%D0%B8%D1%80%D0%B0%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">to get to the bottom of it</span> ☜ <span class="esp">investigar a fondo</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">to be left wondering / to never find out</span> ☜ <span class="esp">quedarse con la duda</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">desventaja:</span> ☜<br>
      <span class="title">drawback</span> (general, neutral)<br>
      <span class="title">trade-off</span> (what you sacrifice)<br>
      <span class="title">catch</span> (what they don't tell you)<br>
      <span class="title">pitfall</span> (hidden problem)<br>
      <span class="skull">☠︎︎</span> <span class="example">One of the pitfalls of freelancing is the unstable income.</span> <span class="skull">☠︎︎</span> <span class="example">The trade-off is that you work weekends.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">sell yourself short</span> ☜ <span class="esp">subestimarse</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `translucent /trænsˈlusənt/ (=semi-transparent)<br>
      opaque /oʊˈpeɪk/<br>
      <span class="skull">☠︎︎</span> <span class="example">If the empanada is so greasy it turns a napkin translucent, it shouldn't be served as if you're supposed to eat that much grease.</span>`,
      englishImages: [
      'https://baoshengindustry.com/wp-content/uploads/2026/02/Transparent-vs-Translucent-vs-Opaque.png',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">blot <span class="or">or</span> soak up <span class="or">or</span> pat down</span> ☜ <span class="esp">secar la grasa extra (en comidas freídas)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">You have to blot the extra grease off.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">vilify</span> ☜ <span class="esp">denigrar, vilipendiar</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Pro-life people are vilified and thought of as in opposition to the values that lead someone to be pro-choice.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">virtuous</span> ☜ <span class="esp">virtuoso, moral</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Both are equally virtuous stances.</span> <span class="esp">Ambos son dos posturas igualmente morales.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">adamant</span> ☜ <span class="esp">firme, inflexible</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I understand why pro-life people are so adamant in their stance.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">compromise on</span> ☜ <span class="esp">ceder</span><br> = accept a substandard<br>
      <span class="skull">☠︎︎</span> <span class="example">In that belief, abortion would then be baby murder. This is something that can ever really be compromised on.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">weigh X against Y</span> ☜ <span class="esp">sopesar X frente Y, comparar X con Y</span><br>
      <span class="skull">☠︎︎</span> <span class="example">All benefits of a pro-choice outlook have to be directly weighed against baby murder.</span>`,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">grave sin</span> ☜ <span class="esp">pecado mortal</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">serious/grave offense</span> ☜ <span class="esp">delito grave</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">doesn't compute to me</span> ☜ <span class="esp">no me cuadra</span><br>
      <span class="skull">☠︎︎</span> <span class="example">It doesn't really compute to me that...</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">moral high ground</span> ☜ <span class="esp">supremacía moral</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">equate (sth with sth)</span> /ɪˈkweɪt/ ☜ <span class="esp">equiparar (algo con algo)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">You are equating being pro-life with being religious.</span>`,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">mentalmente tosta'o</span><br>
      - mentally fried/exhausted/drained<br>
      - brain-dead`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `fetus /ˈfitəs/ <span class="esp">feto</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">bodily</span> ☜ <span class="esp">corporal, del cuerpo, fisiológico</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Does the mind survive when bodily life ends?</span> <span class="skull">☠︎︎</span> <span class="example">She's lost several bodily functions and now needs constant care.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">trespass (on someone's property)</span> ☜ <span class="esp">violar propiedad privada, meterse/entrar (a la propiedad de alguien)</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">all manner of</span> ☜ <span class="esp">todo tipo de</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The Bible says all manner of things that the average Christian would never subscribe to, particularly in the Old Testament /ˈtɛstəmənt/.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `сгор<span class="stress">а</span>ние <span class="esp">combustión</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `на медленном/среднем/сильном огне <span class="esp">a fuego lento/medio/alto</span><br>
      <span class="star">☆</span> Разогрейте масло на среднем огне.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Verbs for "put":<br><br>
      <span class="sickle">☭</span> класть (несов.) / положить (сов.) <span class="esp">poner</span> (dentro de / objetos "planos" / acostando un objeto alto)<br>
      NOTE: Never say ложить (несов.) as it sounds illiterate. There's an entry of it on Викисловарь and it's labeled as просторечное.<br>
      <span class="star">☆</span> Когда масло хорошо разогрелось, положите подготовленный картофель. <span class="esp">Cuando el aceite se haya calentado bien, ponga las papas ya listas.</span> <span class="star">☦</span> Я клад<span class="stress-y">у</span> телефон в карман перед тем, как выйти из дома. <span class="star">☆</span> Положи книгу на стол. <span class="star">☦</span> Мама сказала, что на этот стол нельзя ничего класть.<br>
      <span class="sickle">☭</span> ставить (несов.) / постасить (сов.) (objetos "parados")<br>
      <span class="star">☆</span> Официантка ставит тарелки на стол. <span class="esp">La mesera está poniendo los platos en la mesa.</span> <span class="star">☦</span> Поставь тарелку в р<span class="stress">а</span>ковину. <span class="esp">Ponga el plato en el lavaplatos.</span><br>
      <span class="sickle">☭</span> вешать (несов.) / повесить (сов.) <span class="esp">poner (=colgando), colgar</span><br>
      <span class="star">☆</span> Работаю в магазине одежды и целый день в<span class="stress">е</span>шаю одежду на в<span class="stress">е</span>шалки. <span class="esp">Trabajo en una tienda de ropa y todo el día estoy colgando ropa en los ganchos.</span> <span class="star">☦</span> В СССР люди часто в<span class="stress">е</span>шали ковёр на стену. <span class="esp">En la URSS, la gente solía poner (=colgar) el tapete en la pared.</span>`,
      inflection: `<span class="aspect">несов:</span> класть <span class="aspect">сов:</span> положить
      <span class="aspect">несов:</span> ставить <span class="aspect">сов:</span> поставить
      <span class="aspect">несов:</span> в<span class="stress">е</span>шать <span class="aspect">сов:</span> пов<span class="stress">е</span>сить`,
      russianLinks: [
      { char: 'класть', url: 'http://ru.wiktionary.org/wiki/%D0%BA%D0%BB%D0%B0%D1%81%D1%82%D1%8C' },
      { char: 'поставить', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%B2%D0%B8%D1%82%D1%8C' },
      { char: 'повесить', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%B2%D0%B5%D1%81%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: `在乎<br>
      <span class="pinyin">zàihu</span><br>
      <span class="esp">importar</span><br><br>
      <span class="circle-word">戒</span> 我不在乎你的想法 <span class="pinyin">wǒ bù zàihu nǐ de xiǎngfǎ</span> <span class="esp">No me importa lo que piense ud.</span> <span class="circle-word">律</span> 我不在乎钱 <span class="pinyin">wǒ bù zàihu qián</span> <span class="esp">No me importa el dinero.</span> <span class="circle-word">缘</span> 你在乎别人怎么看你妈? <span class="pinyin">nǐ zàihu biérén zěnme kàn nǐ ma?</span> <span class="esp">A usted le importa cómo la gente lo vea?</span> <span class="circle-word">劫</span> 家人是每个人最在乎的 <span class="esp">La familia es lo que más nos importa a todos.</span>`,
      handwritten: `在乎`,
      traditional: `在乎`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `最不 + subjective verb<br>
      <span class="pinyin">zuìbù</span><br>
      <span class="esp">lo que menos..., lo último que... + verbo</span><br><br>
      <span class="circle-word">戒</span> 我最不想看到的是你哭 <span class="pinyin">wǒ zuìbù xiǎng kàndào de shì nǐ kū</span> <span class="esp">Lo que menos quiero ver a ti llorando.</span> <span class="circle-word">律</span> 他的意见我最不在乎的 <span class="pinyin">tā de yìjiàn wǒ zuìbù zàihu de</span> <span class="esp">Su opinión es lo que menos me importa.</span>`,
      handwritten: `最不`,
      traditional: `最不`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Когда масло хорошо разогрелось положите подготовленный картофель чтобы он <u>лежал</u> свободно. <span class="esp">...de manera que queden sueltas [las papas].</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `определить <span class="esp">determinar, indentificar, definir, establecer</span><br>
      <span class="star">☆</span> А вообще лайфхак как определить готовность разогрева масла - кинуть кусочек еды что будешь жарить туда. Когда будет б<span class="stress-y">у</span>лькать как тебе нравится то масло стало ок. <span class="esp">Ah, y de paso, un tip para saber cuándo está caliente el aceite — le tiras/echas un pedacito de lo que vas a freír. Cuando burbujee como te gusta, ya está listo.</span>`,
      inflection: `<span class="aspect">несов:</span> определ<span class="stress">я</span>ть <span class="aspect">сов:</span> определ<span class="stress">и</span>ть`,
      russianLinks: [
      { char: 'определить', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `А это похоже <u>больше</u> на картошка фри. <span class="esp">Pero esto se parece <u>más</u> a papas fritas.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: `起床<br>
      <span class="pinyin">qǐchuáng</span><br>
      <span class="esp">levantarse</span><br><br>
      <span class="circle-word">神</span> 为什么起床这么难? <span class="pinyin">wèishénme qǐchuáng zhème nán?</span> <span class="esp">Por qué es tan difícil levantarse?</span> <span class="circle-word">佛</span> 什么情况, 你还没起床呢?! <span class="pinyin">shénme qíngkuàng, nǐ háiméi qǐchuáng ne</span> <span class="esp">Qué pasó? Todavía no se ha levantado?</span>`,
      handwritten: `起床`,
      traditional: `起床`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `苹果<br>
      <span class="pinyin">píngguǒ</span><br>
      <span class="esp">manzana</span><br><br>
      <span class="circle-word">禅</span> 他说你说过你喜欢苹果 <span class="esp">Él dijo que usted dijo que a usted le gustan las manzanas.</span> <span class="circle-word">悟</span> 听说苹果能给人能量 <span class="pinyin">tīngshuō píngguǒ néng gěi rén néngliàng</span> <span class="esp">Dicen/He escuchado que las manzanas le dan a uno energía.</span>`,
      handwritten: `苹果`,
      traditional: `蘋果`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">take hold</span> ☜ <span class="esp">establecerse, consolidarse, afianzarse, arraigarse (=dicho de un sistema, una política, o un hábito); agarrar, tomar (algo); apoderarse, invadir (=dicho de un sentimiento)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The new policy is starting to take hold.</span> <span class="skull">☠︎︎</span> <span class="example">Once the habit takes hold, it's hard to break.</span> <span class="esp">Una vez el hábito se arraiga, es difícil dejarlo.</span> <span class="skull">☠︎︎</span> <span class="example">Take hold of the rope and pull.</span> <span class="esp">Agarra la cuerda y jala.</span> <span class="skull">☠︎︎</span> <span class="example">Panic took hold of the crowd.</span> <span class="esp">El pánico se apoderó de la multitud.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">barren</span> /ˈbærən/ ☜ <span class="esp">árido, infértil, estéril</span><br>`,
      englishImages: [
      'https://dcom-image-definition-optimized.dictionary.com/definitions/barren/barren-6a051a8608d51f4b2c710417-450.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">whinny</span> /ˈhwɪni, ˈwɪni/ ☜ <span class="esp">relinchar; relincho</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The horse was whinnying in its stall.</span> <span class="skull">☠︎︎</span> <span class="example">The horse let out a whinny.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">to chance</span> ☜ <span class="usage">(informal, common)</span> <span class="esp">arriesgar</span><br>
      The phrase "chance it = arriesgarse" is particularly common.<br>
      <span class="skull">☠︎︎</span> <span class="example">The forecast <u>called for</u> snow, but we decided to chance it and drive up to the cabin anyway.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">perilous</span> /ˈpɛrələs/ ☜ <span class="esp">peligroso, arriesgado</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The sailor embarked on a perilous journey/voyage /ˈvɔɪɪdʒ/ across the Atlantic in a small boat.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">blistering heat / blistering cold</span> ☜ <span class="esp">calor abrasador / frío violento/feroz/despiadado</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">risk life and limb</span> ☜ <span class="esp">jugarse la vida (haciendo algo peligroso)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Firefighters risked life and limb to pull the children from the burning house.</span> <span class="skull">☠︎︎</span> <span class="example">He was risking life and limb just to get that perfect photograph.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">physical/bodily integrity</span> ☜ <span class="esp">integridad física</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">ominous</span> /ˈɑmənəs/ ☜ <span class="esp">amenazante, siniestro, inquietante, de mal agüero</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Those clouds look very ominous; I think there's going to be a storm.</span> <span class="skull">☠︎︎</span> <span class="example">An ominous sign appeared.</span> <span class="skull">☠︎︎</span> <span class="example">The atmosphere was ominous.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">moat</span> /moʊt/ ☜ <span class="esp">foso</span><br>
      The deep, wide ditch (=<span class="esp">zanja</span>) or trench (=<span class="esp">zanja</span>) dug around a castle, fortress, or fortified town, which is often filled with water.`,
      englishImages: [
      'https://www.castlewales.com/2023-09-29-14h19m32s970.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">zipline / zip line</span> ☜ <span class="esp">tirolesa</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I've always wanted to ride a zipline high up in the trees.</span>`,
      englishImages: [
      'https://eldoradosonoma.com/wp-content/uploads/2020/08/Sonoma-Zipline-Canopy-Tour.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">hair net</span> ☜ <span class="esp">redecilla</span><br>`,
      englishImages: [
      'https://image.made-in-china.com/202f0j00vYgoQUMahdkA/100PCS-Lot-Five-Colors-Nylon-Hairnets-Black-Brown-Coffee-Color-Invisible-Soft-Elastic-Lines-Hair-Net.webp',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">dreaded</span> ☜ <span class="esp">temido, terrible</span><br>
      <span class="skull">☠︎︎</span> <span class="example">It was destiny that his kiss wold break the dreaded curse.</span> <span class="skull">☠︎︎</span> <span class="example">The dreaded day arrived/came.</span> <span class="skull">☠︎︎</span> <span class="example">He finally faced his dreaded opponent.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `shake out the hair (loosen and let fall freely)<br>
      toss your hair (back/free (flip back with a quick motion)<br>
      swish (side to side)<br>
      = verbs for shaking your hair to let your hair fall freely and settle after being confined, like after taking off a helmet.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">chamber of commerce</span> ☜ <span class="esp">cámara de comercio</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">go on / be on our honeymoon</span> ☜ <span class="esp">irse de / estar en la luna de miel</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `туш<span class="stress">и</span>ть <span class="esp">apagar, extinguir (el fuego); cocinar a fuego lento; guisar (carne)</span> (común y natural)<br>
      <span class="star">☆</span> Я на первых <u>же</u> секундах подумал: "Он что, будет горящее масло водой тушить?" <span class="esp">..."Este qué? En serio va a apagar el aceite ardiendo con agua?</span> <span class="star">☦</span> Тушить пож<span class="stress">а</span>р. <span class="esp">Apagar un incendio.</span> <span class="star">☆</span> Потушить св<span class="stress">е</span>чку. <span class="esp">Apagar una vela.</span> <span class="star">☦</span> Тушить мясо/капусту...`,
      inflection: `<span class="aspect">несов:</span> туш<span class="stress">и</span>ть <span class="aspect">сов:</span> затуш<span class="stress">и</span>ть/потуш<span class="stress">и</span>ть`,
      russianLinks: [
      { char: 'тушить', url: 'https://ru.wiktionary.org/wiki/%D1%82%D1%83%D1%88%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `гор<span class="stress">я</span>щий <span class="esp">en llamas, ardiendo</span><br>
      <span class="star">☆</span> Пожарные использовали авиационное оборудование для сброса воды на горящий лес. <span class="esp">Los bomberos usaron equipos aéreos para arrojar agua sobre el bosque en llamas.</span> <span class="star">☦</span> Не вздумай лить воду в горящее масло. <span class="esp">No se le vaya a ocurrir echarle agua al aceite ardiendo.</span>`,
      inflection: `<span class="aspect">несов:</span> лить`,
      russianLinks: [
      { char: 'лить', url: 'https://ru.wiktionary.org/wiki/%D0%BB%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `пот<span class="stress-y">у</span>хнуть <span class="esp">apagarse (fuego); apagarse, atenuarse (figurativo)</span><br>
      <span class="star">☆</span> Свеч<span class="stress">а</span> сама пот<span class="stress-y">у</span>хла. <span class="esp">La vela se apagó sola.</span> <span class="star">☦</span> Костёр пот<span class="stress-y">у</span>х. <span class="esp">La fogata se apagó.</span> <span class="star">☆</span> Интерес пот<span class="stress-y">у</span>х. <span class="star">☦</span> Вражд<span class="stress">а</span> пот<span class="stress-y">у</span>хла. <span class="esp">Las hostilidades se atenuaron.</span> <span class="star">☆</span> Свет потух. <span class="esp">Se fue la luz.</span> (although here "свет погас" is slightly more common for a power outage) <span class="star">☦</span> Когда выключил огонь, возникла надежда (stylistic with a humorous tone, one would say была надежда more often) — в принципе можно было даже оставить, оно бы пот<span class="stress-y">у</span>хло. <span class="esp">Cuando apagó el fuego, hubo esperanza, lo normal hubiera sido dejarlo ahí, se hubiera apagado.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> пот<span class="stress-y">у</span>хнуть`,
      russianLinks: [
      { char: 'потухнуть', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D1%82%D1%83%D1%85%D0%BD%D1%83%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `загор<span class="stress">е</span>ться <span class="esp">encenderse, prenderse, incendiarse</span><br>
      <span class="star">☆</span> Осторожно! Дом может загореться! <span class="esp">Cuidado! Se puede prender/incendiar la casa!</span> <span class="star">☦</span> Бумажные фон<span class="stress">а</span>рики легко могут загореться, если с ними не обращаться осторожно. <span class="esp">Los faroles de papel se pueden quemar (=incendiar) si no se manejan con cuidado.</span> <span class="star">☆</span> Я налил<span class="stress">а</span> много масла и сковородка загорелась. <span class="esp">Le eché mucho aceite y la paila se encendió/prendió.</span><br>
      <span class="sickle">☭</span> There's the expression загореться идеей (=emocionarse con una idea). For example, Он загорелся идеей открыть каф<span class="stress">е</span>.<br>`,
      inflection: `<span class="aspect">несов:</span> загор<span class="stress">а</span>ться <span class="aspect">сов:</span> загор<span class="stress">е</span>ться`,
      russianLinks: [
      { char: 'загореться', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D0%B3%D0%BE%D1%80%D0%B5%D1%82%D1%8C%D1%81%D1%8F' }
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Больше ничего на ум не приходит. <span class="esp">No se me ocurre nada más.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `音乐<br>
      <span class="pinyin">yīnyuè</span><br>
      <span class="esp">música</span><br><br>
      <span class="circle-word">空</span> 会是他反音乐吗? <span class="pinyin">huì shì tā fàng yīnyuè ma? </span> <span class="esp">Será él el que ponga la música?</span>`,
      handwritten: `音乐`,
      traditional: `音樂`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `摇滚<br>
      <span class="pinyin">yáogǔn</span><br>
      <span class="esp">rock</span><br><br>
      <span class="circle-word">静</span> 我是听(着)摇滚长大的, (都)因为我(的)哥哥们 <span class="pinyin">wǒ shì tīng (zhe) yáogǔn zhǎngdà de, (dōu) yīnwèi wǒ (de) gēgemen </span> <span class="esp">Crecí escuchando rock por mis hermanos.</span> <span class="unpack">⟨WHERE</span> 是... 长大的 is a structure to mean how you grew up; 都因为 all because...<span class="unpack">⟩</span>`,
      handwritten: `摇滚`,
      traditional: `搖滾`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `金属<br>
      <span class="pinyin">jīnshǔ</span><br>
      <span class="esp">metal</span><br><br>
      <span class="circle-word">定</span> 我(用吉他)弹金属歌 <span class="pinyin">wǒ (yòng jítā) tán jīnshǔ gē</span> <span class="esp">Toco canciones de metal (en la guitarra)</span> <span class="circle-word">忍</span> 我玩金属乐 or 我搞金属 <span class="pinyin">wǒ wán jīnshǔ yuè ...or... wǒ gǎo jīnshǔ<span> <span class="esp">Toco metal.</span>`,
      handwritten: `金属`,
      traditional: `金屬`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `便宜<br>
      <span class="pinyin">piányi</span><br>
      <span class="esp">barato</span><br><br>
      <span class="circle-word">慧</span> 想法就是买便宜的 <span class="pinyin">xiǎngfǎ jiùshì mǎi piányi de</span> <span class="esp">La idea es comprar barato.</span>`,
      handwritten: `便宜`,
      traditional: `便宜`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">steed</span> ☜ <span class="esp">corcel</span>`,
      englishImages: [
      'https://equineworld.co.uk/images/black.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `разогр<span class="stress">е</span>ться <span class="or">или</span> размин<span class="stress">а</span>ться <span class="esp">calentar (los músculos)</span><br>
      <span class="star">☆</span> Разогрейтесь / Разомн<span class="stress">и</span>тесь <span class="esp">Calienten!</span><br>
      <span class="sickle">☭</span> A "warm-up" is разм<span class="stress">и</span>нка. For example, давайте делаем разминку.`,
      inflection: `<span class="aspect">несов:</span> разогрев<span class="stress">а</span>ться <span class="aspect">сов:</span> разогр<span class="stress">е</span>ться
      <span class="aspect">несов:</span> размин<span class="stress">а</span>ться <span class="aspect">сов:</span> разм<span class="stress">я</span>ться`,
      russianLinks: [
      { char: 'разогреться', url: 'https://ru.wiktionary.org/wiki/%D1%80%D0%B0%D0%B7%D0%BE%D0%B3%D1%80%D0%B5%D1%82%D1%8C%D1%81%D1%8F' },
      { char: 'размяться', url: 'https://ru.wiktionary.org/wiki/%D1%80%D0%B0%D0%B7%D0%BC%D1%8F%D1%82%D1%8C%D1%81%D1%8F#%D1%80%D0%B0%D0%B7%D0%BC%D1%8F%CC%81%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `фит<span class="stress">и</span>ль <span class="esp">mecha de una vela</span><br><br>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://cs11.livemaster.ru/storage/topicavatar/600x450/3d/37/3b1b1ed25d9c20a3a382c2ed98fe8a1c49b7pw.jpg?h=_R88trKP1ANUnxp_i0zDBQ',
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `подгор<span class="stress">е</span>ть <span class="esp">ofenderse, estar dolido</span> (informal, slang)<br>
      <span class="star">☆</span> У него подгорает от таких шуток. <span class="esp">Él se ofende mucho por esos chistes.</span> <span class="star">☦</span> Вот у тебя подгорает, хахаха! <span class="esp">Ud. lo que está es ofendidito, jajaja!</span> <span class="star">☆</span> Кажется, у него опять подгорело от комментариев в интернете.`,
      inflection: `<span class="aspect">несов:</span> подгор<span class="stress">а</span>ть <span class="aspect">сов:</span> подгор<span class="stress">е</span>ть`,
      russianLinks: [
      { char: 'подгореть', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%B4%D0%B3%D0%BE%D1%80%D0%B5%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `"light fire/turn on/burn" verbs thesaurus:<br>
      &nbsp;<br>
      <span class="gold">Starting the fire / Igniting / Turning on</span><br>
      <span class="sickle">☭</span> зажиг<span class="stress">а</span>ть <span class="esp">prender, encender</span> (especially a match, candle, gas stove burner, paper, fire, bulb, or light [включить is more common for electric light]) (implies a quick action)<br>
      <span class="star">☆</span> Зажечь сп<span class="stress">и</span>чку. <span class="esp">Prender un fósforo.</span> <span class="star">☦</span> Зажечь (газовую) конф<span class="stress">о</span>рку. <span class="esp">Prender el fogón.</span> <span class="star">☆</span> Зажечь лампу. <span class="esp">Encender/Prender el bombillo.</span> <span class="star">☦</span> Зажечь огонь в Москве/квартире. <span class="esp">Prender fuego a Moscú/su apartamento.</span> <span class="star">☆</span> Зажечь олимпийский огонь. <span class="esp">Encender la torcha olímpica.</span><br>
      <span class="sickle">☭</span> разжиг<span class="stress">а</span>ть <span class="esp">prender, avivar</span> (especially a campfire, firepit, fireplace) (implies effort, starting it from small pieces and get it going) (when used figuratively, it's "avivar/reavivar/incitar")<br>
      <span class="star">☆</span> Разжечь костёр. <span class="esp">Prender/Hacer una fogata.</span> <span class="star">☦</span> Разжечь пл<span class="stress">а</span>мя их любви. <span class="esp">Reavivar las llamas de su amor.</span> <span class="star">☆</span> Разжечь конфликт. <span class="esp">Provocar el conflicto.</span> <span class="star">☦</span> Разжечь ненависть. <span class="esp">Incitar al odio.</span> <span class="star">☆</span> Разжечь войну. <span class="esp">Provocar una guerra.</span> <span class="star">☦</span> Разжечь манг<span class="stress">а</span>л. <span class="esp">Prender la parrilla.</span><br>
      <span class="sickle">☭</span> поджиг<span class="stress">а</span>ть <span class="esp">prenderle fuego a algo, incendiar</span> (set sth on fire) (implies destruction)<br>
      <span class="star">☆</span> Поджечь дом/здание/машину/мусор/бумагу... <span class="star">☦</span> Он поджёг дом и убежал. <span class="esp">Le prendió fuego a la casa y salió corriendo.</span><br>
      <span class="gold">Catching fire</span><br>
      <span class="sickle">☭</span> загор<span class="stress">е</span>ться <span class="esp">encenderse, incendiarse</span><br>
      <span class="star">☆</span> Осторожно! Дом может загореться! <span class="esp">Cuidado! Se puede incendiar la casa!</span> <span class="star">☦</span> Бумажные фон<span class="stress">а</span>рики легко могут загореться, если с ними не обращаться осторожно. <span class="esp">Los faroles de papel se pueden quemar (=incendiar) si no se manejan con cuidado.</span> <span class="star">☆</span> Я налил<span class="stress">а</span> много масла и сковородка загорелась. <span class="esp">Le eché mucho aceite y la paila se encendió.</span><br>
      There's the expression загореться идеей (=emocionarse con una idea). For example, Он загорелся идеей открыть кафе.<br>
      <span class="sickle">☭</span> всп<span class="stress">ы</span>хнуть <span class="esp">encenderse de golpe</span><br> (a bit journalistic)
      <span class="star">☆</span> Огонь вспыхнул. <span class="esp">El fuego se avivó.</span> <span class="star">☦</span> В квартире посред<span class="stress">и</span> ночи вспыхнул пожар. <span class="esp">Se produjo un incendio en el medio de la noche en el apartamento.</span><br>
      <span class="gold">Burning down</span><br>
      <span class="sickle">☭</span> сжечь <span class="esp">quemar, incinerar</span> (transitive) (implies destroying with fire voluntarily or accidentally) (also used with food)<br>
      <span class="star">☆</span> Сжёг все письма. <span class="esp">Quemó todas las cartas.</span> <span class="star">☦</span> Это письмо нужло было сжечь раньше. <span class="esp">Esta carta debió haber sido quemada antes.</span> <span class="star">☆</span> Сжечь мосты. <span class="esp">Quemar puentes/Cortar lazos.</span> (fig.) <span class="star">☦</span> Протестующие сожгл<span class="stress">и</span> несколько автомоб<span class="stress">и</span>лей. <span class="esp">Los protestantes quemaron varios carros.</span> <span class="star">☆</span> Меня сжигает страсть к ней. <span class="esp">Me arde la pasión por ella.</span> <span class="star">☦</span> Поэты стихами жгут сердца людей. (сжигать here is not suitable) <span class="star">☆</span> Она сожгл<span class="stress">а</span> дом. <span class="esp">Quemó la casa.</span> <span class="star">☦</span> Сожгла еду. <span class="esp">Quemé la comida.</span><br>
      <span class="sickle">☭</span> сгор<span class="stress">е</span>ть <span class="esp">quemarse</span> (reflexive) (also used with food)<br>
      Difference between the imperfectives сгорать and гореть is that the former is about to burn out/burn to ashes, while the latter is the general ongoing "burn".
      <span class="star">☆</span> Лучше быстро сгореть, чем медленно угас<span class="stress">а</span>ть. <span class="esp">Mejor quemarse que apagarse lentamente.</span> <span class="star">☦</span> Дом сгорел дотл<span class="stress">а</span>. <span class="esp">La casa se quemó hasta los cimientos.</span> <span class="star">☆</span> Мотор сгорел. <span class="esp">El motor se quemó.</span> (=not necessarily flames) <span class="star">☦</span> Боюсь сгореть з<span class="stress">а</span>живо. <span class="esp">Mi miedo es morir quemado.</span> <span class="star">☆</span> В воде бумага не гор<span class="stress">и</span>т вообще. <span class="esp">Un papel no arde en el agua.</span> <span class="star">☦</span> Горит свет. <span class="esp">Una luz resplandece.</span> <span class="star">☆</span> Дом горит. <span class="esp">La casa se quema/se está quemando.</span> <span class="star">☦</span> Спичка сгорает за 3 секунды. <span class="esp">Un fósforo se quema en 3 segundos.</span> <span class="star">☆</span> Костёр горит всю ночь. <span class="esp">Una fogata arde/sigue encendida toda la noche.</span><br>
      <span class="sickle">☭</span> подгор<span class="stress">е</span>ть <span class="esp">quemarse</span> (reflexive) (used with food)<br>
      Сжечь еду (=quemar la comida) is also used, although this reflexive verb is used more often.<br>
      <span class="star">☆</span> Арепа подгор<span class="stress">а</span>ет! <span class="esp">Se está quemando la arepa!</span> <span class="star">☦</span> У тебя рис подгор<span class="stress">и</span>т. <span class="esp">Se le va a quemar el arroz.</span> <span class="star">☆</span> Мясо немного подгор<span class="stress">е</span>ло. <span class="star">☦</span> Пирог уже подгорает, выключи плиту. <span class="esp">El pastel ya se está quemando, apague el fogón.</span> <span class="star">☆</span> Конечно у меня еда подгорает, когда за окном такая. А у вас бы ничего не подгорело? <span class="esp">Claro que se me quema la comida cuando hay eso por la ventana. A ustedes no se le hubiera quemado nada?</span> (=there's a distraction out the window)<br>
      <span class="gold">Burning oneself</span><br>
      <span class="sickle">☭</span> обжечь(ся) <span class="esp">quemarse</span> (accidentally)<br>
      <span class="star">☆</span> Я обжёг палец о горячую плиту. <span class="esp">Me quemé el dedo con el fogón caliente.</span> <span class="star">☦</span> Горячий чай может обжечь язык. <span class="esp">El té caliente puede quemar la lengua.</span> <span class="star">☆</span> Осторожно, не обожг<span class="stress">и</span>сь. <span class="esp">Cuidado se quema.</span><br>
      <span class="sickle">☭</span> обгор<span class="stress">е</span>ть <span class="or">или</span> загор<span class="stress">е</span>ть <span class="esp">quemarse (la piel por el sol)</span><br>
      Looks like обгореть is clearly more common.<br>
      <span class="star">☆</span> Я быстро/легко обгораю/загораю. <span class="esp">Yo me quemo fácil.</span> <span class="star">☦</span> Обгорел на солнце. <span class="esp">Me quemé en el sol.</span> <span class="star">☆</span> X<span class="esp">X</span>`,
      inflection: `<span class="aspect">несов:</span> зажиг<span class="stress">а</span>ть <span class="aspect">сов:</span> заж<span class="stress">е</span>чь
      <span class="aspect">несов:</span> разжиг<span class="stress">а</span>ть <span class="aspect">сов:</span> разж<span class="stress">е</span>чь
      <span class="aspect">несов:</span> поджиг<span class="stress">а</span>ть <span class="aspect">сов:</span> подж<span class="stress">е</span>чь
      ━━━━━━━━━━━━━━━
      <span class="aspect">несов:</span> загор<span class="stress">а</span>ться <span class="aspect">сов:</span> загор<span class="stress">е</span>ться
      <span class="aspect">несов:</span> всп<span class="stress">ы</span>хивать <span class="aspect">сов:</span> всп<span class="stress">ы</span>хнуть
      ━━━━━━━━━━━━━━━
      <span class="aspect">несов:</span> сжиг<span class="stress">а</span>ть / жечь <span class="aspect">сов:</span> сжечь
      <span class="aspect">несов:</span> сгор<span class="stress">а</span>ть / гор<span class="stress">е</span>ть <span class="aspect">сов:</span> сгор<span class="stress">е</span>ть
      <span class="aspect">несов:</span> подгор<span class="stress">а</span>ть <span class="aspect">сов:</span> подгор<span class="stress">е</span>ть
      ━━━━━━━━━━━━━━━
      <span class="aspect">несов:</span> обжиг<span class="stress">а</span>ть(ся) <span class="aspect">сов:</span> обжечь(ся)
      <span class="aspect">несов:</span> обгор<span class="stress">а</span>ть <span class="aspect">сов:</span> обгор<span class="stress">е</span>ть`,
      russianLinks: [
      { char: 'зажечь', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D0%B6%D0%B5%D1%87%D1%8C#%D0%B7%D0%B0%D0%B6%D0%B5%CC%81%D1%87%D1%8C' },
      { char: 'поджечь', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%B4%D0%B6%D0%B5%D1%87%D1%8C' },
      { char: 'разжечь', url: 'https://ru.wiktionary.org/wiki/%D1%80%D0%B0%D0%B7%D0%B6%D0%B5%D1%87%D1%8C' },
      { char: 'загореться', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D0%B3%D0%BE%D1%80%D0%B5%D1%82%D1%8C%D1%81%D1%8F' },
      { char: 'вспыхнуть', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D1%81%D0%BF%D1%8B%D1%85%D0%BD%D1%83%D1%82%D1%8C' },
      { char: 'сжечь', url: 'https://ru.wiktionary.org/wiki/%D1%81%D0%B6%D0%B5%D1%87%D1%8C' },
      { char: 'подгореть', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%B4%D0%B3%D0%BE%D1%80%D0%B5%D1%82%D1%8C' },
      { char: 'обжечь', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D0%B1%D0%B6%D0%B5%D1%87%D1%8C' },
      { char: 'обгореть', url: 'https://ru.wiktionary.org/wiki/%D0%BE%D0%B1%D0%B3%D0%BE%D1%80%D0%B5%D1%82%D1%8C' },
      ],
    },
    {
      chinese: `我不会说这样的东西<br>
      <span class="esp">Yo no diría algo así</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `完美<br>
      <span class="pinyin">wánměi</span><br>
      <span class="esp">perfecto</span><br><br>
      <span class="circle-word">业</span> 你是完美的 <span class="esp">Eres perfecta.</span> <span class="circle-word">果</span> 好完美的夜晚 <span class="pinyin">hǎo wánměi de yèwǎn</span> <span class="esp">Qué noche perfecta!</span>`,
      handwritten: `完美`,
      traditional: `完美`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `到底 (not vulgar, slightly colloquial)<br>
      <span class="pinyin">dàodǐ</span><br>
      <span class="esp">al final [sí o no?]</span> (in some cases)<br><br>
      More than anything, it's an emphatic expression that makes the sentence sound stronger. It can carry impatience or simply curiosity.<br>
      <span class="circle-word">因</span> 你到底去不去? <span class="esp">Al final sí va a ir o no?</span> <span class="circle-word">真</span> 你到底是谁? <span class="pinyin">nǐ dàodǐ shì shéi?</span> <span class="esp">Y quién es que es usted?</span> <span class="circle-word">诚</span> 你到底想做什么? <span class="esp">Qué es lo que quiere hacer ud. pues entonces?</span> (with exasperation) <span class="circle-word">信</span> 你到底去哪了? <span class="pinyin">nǐ dàodǐ qù nǎ le?</span> <span class="esp">Y ud. dónde es que estaba metido?</span> <span class="circle-word">义</span> 他们俩到底为什么分手? <span class="pinyin">tāmen liǎ dàodǐ wèishénme fēnshǒu?</span> <span class="esp">Y esos dos por qué fue que se separaron?</span> <span class="unpack">⟨WHERE</span> 俩 two/both; 分手 break up<span class="unpack">⟩</span>`,
      handwritten: `到底`,
      traditional: `到底`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">talking-to / scolding / telling-off</span> ☜ <span class="esp">jalón de orejas</span><br>
      = to lecture, to reprimand<br>
      <span class="skull">☠︎︎</span> <span class="example">My dad gave me a talking-to.</span> <span class="skull">☠︎︎</span> <span class="example">I'll give him a good talking-to.</span>`,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">report</span> ☜ <span class="esp">denunciar</span><br>
      = informing authorities or a company about a crime, accident, or rule violation.<br>
      <span class="skull">☠︎︎</span> <span class="example">Why do women wait years to report rape/sexual assault cases?</span> <span class="skull">☠︎︎</span> <span class="example">I need to report a stolen car.</span>`,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `但是 vs. 可是<br>
      <span class="pinyin">dànshì vs. kěshì</span><br>
      <span class="esp">pero</span><br><br>
      Interchangeable for "but", but the structure 虽然..., 但是 (=although...) can only have 但是. 可是 can be used by itself, and it also has another meaning, which is "indeed". 但是 or simply 但 seems to be more common, carrying more weight than 可是, which may sound more euphemistic. In structures like 简单但是好看 <span class="pinyin">jiǎndān dànshì hǎokàn</span> <span class="esp">Simple pero bonito/hermosa.</span>, 可是 cannot be used.`,
      handwritten: `但是 vs. 可是`,
      traditional: `但是vs. 可是`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `虽然很晚了, 但(是)他还在学习<br>
      <span class="pinyin">suīrán hěn wǎn le, dàn(shì) tā háizài xuéxí</span>
      <span class="esp">Aunque es tarde, él sigue estudiando.</span>`,
      handwritten: `虽然很晚了, 但是他还在学习`,
      traditional: `雖然很晚了，但是他還在學習`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `房子 <span class="pinyin">fángzi</span> <span class="esp">casa</span> (estructura)<br>
      屋子 <span class="pinyin">wūzi</span> <span class="esp">habitación</span><br>
      屋 <span class="pinyin">wū</span> (seen as 屋里 <span class="esp">en el cuarto</span>)<br>
      家 <span class="pinyin">jiā</span> <span class="esp">hogar</span><br><br>
      <span class="circle-word">礼</span> 这房子很大 <span class="pinyin">zhè fángzi hěn dà</span> <span class="esp">Esa casa es muy grande.</span> <span class="circle-word">智</span> 屋子里有人 <span class="pinyin">wūzi lǐ yǒu rén</span> <span class="esp">En el cuarto hay alguien.</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `相信<br>
      <span class="pinyin">xiāngxìn</span><br>
      <span class="esp">creer</span><br><br>
      <span class="circle-word">仁</span> 我不相信这样的东西 <span class="esp">No creo en esas cosas.</span> <span class="circle-word">勇</span> 我相信你所说的一切 <span class="pinyin">wǒ xiāngxìn nǐ suǒ shuō yīqiè</span> <span class="esp">Creo todo lo que usted dice.</span> <span class="circle-word">恕</span> 我不相信他 <span class="esp">No le creo [lo que él dice/está diciendo].</span>`,
      handwritten: `相信`,
      traditional: `相信`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `一... 就<br>
      <span class="esp">apenas... / cuando... / siempre que...</span><br><br>
      <span class="circle-word">孝</span> 他一回来我就告诉他 <span class="esp">Yo le digo apenas vuelva.</span> <span class="circle-word">忠</span> 我一放学就找你玩 <span class="pinyin">wǒ yī fàngxué jiù zhǎo nǐ wán</span> <span class="esp">Apenas/Cuando salga del colegio, lo busco para que juguemos.</span> <span class="circle-word">廉</span> 一收到通知我就告诉你 <span class="pinyin">yī shōudào tōngzhī wǒ jiù gàosù nǐ</span> <span class="esp">Apenas me llegue el aviso/la notificación, yo le digo.</span><br>
      🧧 The variant 一但... 就 is also used, but it's carries a bit more weight and can sound slightly more formal.`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">rub off</span> ☜ <span class="esp">salirse, borrarse, quitarse (frotando o)</span><br>
      <span class="title">rub off on someone/sth</span> ☜ <span class="esp">pegársele, contagiárse a alguien/algo</span><br>
      The latter means you're starting to have the same mannerisms (=<span class="esp">costumbre</span>)<br>
      <span class="skull">☠︎︎</span> <span class="example">His laziness rubbed off on everyone.</span> <span class="skull">☠︎︎</span> <span class="example">He's talented. Maybe if you spend time with him, his skills will rub off on you.</span> <span class="skull">☠︎︎</span> <span class="example">His bad behaviour has rubbed off on his little brother.</span> <span class="skull">☠︎︎</span> <span class="example">I put lipstick on, but it rubbed off when I ate.</span> <span class="skull">☠︎︎</span> <span class="example">I accidentally drew on my arm with marker, and I had a hard time getting it to rub off.</span> <span class="skull">☠︎︎</span> <span class="example">Mud will rub off easily.</span> <span class="skull">☠︎︎</span> <span class="example">Rob off the excess with a dry cloth.</span> <span class="esp">Quita el exceso frotando con un paño seco.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">gold-plated</span> ☜ <span class="esp">bañado en oro</span><br>
      <span class="title">gold-filled</span> ☜ <span class="esp">laminado en oro</span><br>
      <span class="title">solid gold</span> ☜ <span class="esp">oro puro</span><br>`,
      englishImages: [
      'https://cdn.shopify.com/s/files/1/1770/8517/files/Types_of_Gold_Jewelry_Chart_-_Gold_Plated_Gold_Vermeil_Gold_Filled_Solid_Gold.png?v=1692146484',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">hanger</span> ☜ <span class="esp">gancho</span><br>`,
      englishImages: [
      'https://m.media-amazon.com/images/I/61548Cj26xL._AC_UF894,1000_QL80_.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">bleed onto</span> ☜ <span class="esp">desteñirse</span> (in the wash or hung wet together)<br>
      <span class="title">the dye ran</span> ☜ <span class="esp">el color/la tinta se corrió</span><br>
      <span class="title">rub off on</span> <span class="or">or</span> <span class="title">transfer onto</span> ☜ (from contact)<br>
      <span class="skull">☠︎︎</span> <span class="example">The red shirt bled onto my white socks.</span> <span class="skull">☠︎︎</span> <span class="example">The dye ran and now everything's pink.</span> <span class="skull">☠︎︎</span> <span class="example">The dye ran and stained my shirt.</span> <span class="skull">☠︎︎</span> <span class="example">The color rubbed off on my white couch.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">upkeep</span> ☜ <span class="usage">(more likely to appear in writing/formal speech)</span> <span class="esp">mantenimiento, manutención</span><br>
      <span class="skull">☠︎︎</span> <span class="example">He pays for the upkeep of his children.</span> <span class="skull">☠︎︎</span> <span class="example">The upkeep of the buliding is expensive.</span> <span class="skull">☠︎︎</span> <span class="example">Gardens require a lot of upkeep.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">common area</span> ☜ <span class="esp">área común</span><br>
      = Any space, facility, or land within a property that is shared by multiple residents, tenants, or visitors rather than belonging to a single private owner.<br>
      <span class="baal">𖤐︎</span> The use of 'maintenance' is slightly more natural, but both options are fine.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">Can you point me to...?</span> ☜ <span class="esp">Me indica...?</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Excuse me, can you point me to the elevators?</span> <span class="skull">☠︎︎</span> <span class="example">Can you point me to the nearest station?</span> <span class="skull">☠︎︎</span> <span class="example">Can you point me to the right person?</span> <span class="esp">Me puede dirigir a la persona indicada?</span> <span class="skull">☠︎︎</span> <span class="example">Can you point me to the policy?</span> <span class="esp">Me dice dónde está la política (=dónde puedo encontrarla)?</span> <span class="skull">☠︎︎</span> <span class="example">Can you point me in the right direction?</span> (idiom) <span class="esp">Me puede orientar/guiar?</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `一般<br>
      <span class="pinyin">yībān</span><br>
      <span class="esp">en general, normalmente; normal (=average, not so good), más o menos, ahí</span><br><br>
      In the second meaning, it's normally a slightly negative "meh". 一般般 is seemingly more common(?)<br>
      <span class="circle-word">耻</span> 我一般七点起床 <span class="pinyin">wǒ yībān qī diǎn qǐchuáng</span> <span class="esp">Normalmente me levanto a las 7.</span> <span class="circle-word">恒</span> 一般周末我都在家 <span class="pinyin">yībān zhōumò wǒ dōu zài jiā</span> <span class="esp">Normalmente me quedo en la casa los fines de semana.</span> <span class="circle-word">勤</span> 我一般 <span class="esp">Yo soy más bien normalito</span> (apariencia física) <span class="circle-word">敬</span> 这部电影一般 <span class="pinyin">zhèbù diànyǐng yībān</span> <span class="esp">Esa película es más bien normalita.</span> <span class="circle-word">畏</span> 我水平一般 <span class="pinyin">wǒ shuǐpíng yībān</span> <span class="esp">Mi nivel es... ahí.</span>`,
      handwritten: `一般`,
      traditional: `一般`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `水平<br>
      <span class="pinyin">shuǐpíng</span><br>
      <span class="esp">nivel</span><br><br>
      <span class="circle-word">威</span> 我是什么水平? <span class="esp">Qué nivel soy?</span>`,
      handwritten: `水平`,
      traditional: `水平`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `比较<br>
      <span class="pinyin">bǐjiào</span><br>
      <span class="esp">[ser] como/más bien/algo/relativamente/bastante</span><br><br>
      This is a modest "somewhat". The structure 比较喜欢 is a comparative "me gusta más" or "prefiero".<br>
      <span class="circle-word">严</span> 我比较喜欢这个 <span class="esp">Como que me gusta más este.</span> <span class="circle-word">肃</span> 他比较高 <span class="pinyin">tā bǐjiào gāo</span> <span class="esp">Él es como/relativamente alto.</span> <span class="circle-word">穆</span> 这部电影比较好看 <span class="pinyin">zhèbù diànyǐng bǐjiào hǎo kàn</span> <span class="esp">Esta película está como buena.</span> <span class="circle-word">幽</span> 我觉得这个燕麦片比较甜, 我比较喜欢简单一点的 <span class="pinyin">wǒ juéde zhègè yànmàipiàn bǐjiào tián, wǒ bǐjiào xǐhuān jiǎndān yīdiǎn de</span> <span class="esp">Esta avena me parece que está como que dulce, me gusta más simple.</span> <span class="circle-word">玄</span> 她比较漂亮 <span class="esp">Ella es como bonita.</span>`,
      handwritten: `比较`,
      traditional: `比較`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">ailment</span> /ˈeɪlmənt/ ☜ <span class="esp">malestar, enfermedad, mal</span><br>
      = An illness or sickness, which is usually of a minor or chronic nature. Examples are stomachache, headache, persistent cough, allergies, common cold.<br>
      <span class="skull">☠︎︎</span> <span class="example">Pharmacies are great places to <u>seek advice</u> for a minor ailment.</span> <span class="skull">☠︎︎</span> <span class="example">He retired early due to a lingering heart ailment.</span> <span class="skull">☠︎︎</span> <span class="example">Nausea is a very common ailment during early pregnancy.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">at the touch of....</span> ☜ <span class="esp">con solo tocar un...</span><br>
      <span class="title">on touch / when touched</span> ☜ <span class="esp">al tocarlo</span><br>
      <span class="title">on contact with</span> ☜ <span class="esp">al entrar en contacto con...</span><br>
      <span class="skull">☠︎︎</span> <span class="example">At the touch of a button</span> <span class="skull">☠︎︎</span> <span class="example">The fabric feels soft on touch</span> <span class="skull">☠︎︎</span> <span class="example">The chemical reacts on contact with water.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">sensory</span> /ˈsɛnsəri/ ☜ <span class="esp">sensorial</span><br>
      There's also "sensorial", but it's by far less common than "sensory" according to Ngram.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">abrupt, sudden, sharp</span> ☜ <span class="esp">brusco</span> (change, movement)<br>
      <span class="title">brusque</span> /brʌsk/ ☜ <span class="esp">brusco</span> (attitude, manner = rude)<br>
      <span class="title">rough, ham-fisted, heavy-handed</span> ☜ <span class="esp">brusco</span> (handling stuff)<br>
      <span class="title">curt, brusque</span> /kɝt/ ☜ <span class="esp">brusco, seco</span> (answering)<br>
      <span class="title">blunt</span> ☜ <span class="esp">brusco</span> (speaking)<br>
      <span class="skull">☠︎︎</span> <span class="example">A sudden stop</span> <span class="or">or</span> <span class="example">A sharp brake</span> <span class="esp">Un frenazo brusco.</span> <span class="skull">☠︎︎</span> <span class="example">His secretary was a little brusque.</span> <span class="skull">☠︎︎</span> <span class="example">His brusque manners intimidated most of his students.</span> <span class="skull">☠︎︎</span> <span class="example">He's rough with things.</span> <span class="esp">Es brusco con las cosas.</span> <span class="skull">☠︎︎</span> <span class="example">I'm ham-fisted with fragile things.</span> <span class="skull">☠︎︎</span> <span class="example">She gave me a curt reply.</span> <span class="skull">☠︎︎</span> <span class="example">She answered curtly.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">torment, ordeal</span> /ɔrˈdil, -ˈdiəl/ ☜ <span class="esp">calvario</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">salir del trabajo/colegio</span> =<br>
      <span class="title">leave work / get off work / clock out</span><br>
      <span class="title">leave school / get out of school</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I just have to finish this up and then I'll clock out.</span><br><br>
      <span class="baal">𖤐︎</span> A similar phrase is "off the clock", and it's for when your shift at your job is over. So if I work 9 to 5, then after 5 o'clock I am off the clock.<br>
      <span class="skull">☠︎︎</span> <span class="example">I'm off the clock, sorry.</span> (=if you are at your job after finishing, and are asked by a co-worker to do something)`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">se me pasó/coló</span><br>
      <span class="title">but it still slipped through (the cracks)</span><br>
      <span class="title">but it still got past me</span>
      <span class="title">but somehow I still missed it</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `увлек<span class="stress">а</span>тельно <span class="esp">emocionante, divertido, entretenido</span><br>
      <span class="star">☆</span> Сразу было ясно чем к<span class="stress">о</span>нчится, но от того не менее увлекательно. <span class="esp">Ya era claro cómo iba a terminar, pero eso no le restó emoción.</span> <span class="star">☦</span> Увлекательная история. <span class="esp">Una historia fascinante/impresionante.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `загол<span class="stress">о</span>вок <span class="esp">título (de un libro, artículo), encabezado</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `пизд<span class="stress">ю</span>к <span class="esp">culicagado</span> (slang)<br>
      = Someone very young who does not know much about life.<br>
      <span class="star">☆</span> Этот пиздюк ещё жизни не видел, а уже хочет жениться. <span class="star">☦</span> Какой-то пиздюк разбил мне окно мячом. <span class="esp">Un culicagado me quebró la ventana con un balón.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianLinks: [
      { char: 'пиздюк', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%B8%D0%B7%D0%B4%D1%8E%D0%BA' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `<u>тяжело быть</u> идиотом, я пробовал, мне не понравилось.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `размнож<span class="stress">а</span>ться <span class="esp">reproducirse, multiplicarse</span><br>
      <span class="star">☆</span> И оно ведь будет ещё размножаться. <span class="esp">Y la cosa es que se seguirá reproduciendo.</span> <span class="unpack">⟨WHERE</span> ведь is "la vuelta es que, como ya sabemos,..."<span class="unpack">⟩</span> [said about a guy who did sth dumb] <span class="star">☦</span> Микр<span class="stress">о</span>бы быстро размножаются.`,
      inflection: `<span class="aspect">несов:</span> размнож<span class="stress">а</span>ться <span class="aspect">сов:</span> размн<span class="stress">о</span>житься`,
      russianLinks: [
      { char: 'размножиться', url: 'https://ru.wiktionary.org/wiki/%D1%80%D0%B0%D0%B7%D0%BC%D0%BD%D0%BE%D0%B6%D0%B8%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `выжид<span class="stress">а</span>ть <span class="esp">esperar</span> (strategic waiting)<br>
      <span class="star">☆</span> Он выжидал удобный/подходящий момент. <span class="esp">Esperó el momento oportuno/adecuado.</span> <span class="star">☦</span> Они выжидали, когда рыба подплывёт ближе. <span class="esp">Esperaban hasta/a que el pez se acercara.</span> <span class="star">☆</span> Выждать, пока пройдёт. <span class="esp">Esperar a que pase (todo).</span> <span class="star">☦</span> Надо выждать время. Сейчас не момент. <span class="esp">Hay que esperar el momento. Ahora no es.</span>`,
      inflection: `<span class="aspect">несов:</span> выжид<span class="stress">а</span>ть <span class="aspect">сов:</span> в<span class="stress">ы</span>ждать
      <span class="aspect">несов:</span> подплыв<span class="stress">а</span>ть <span class="aspect">сов:</span> подпл<span class="stress">ы</span>ть`,
      russianLinks: [
      { char: 'выждать', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D1%8B%D0%B6%D0%B4%D0%B0%D1%82%D1%8C' },
      { char: 'подплыть', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D0%BE%D0%B4%D0%BF%D0%BB%D1%8B%D1%82%D1%8C' },
      ],
    },
    {
      chinese: `村子<br>
      <span class="pinyin">cūnzi</span><br>
      <span class="esp">villa, pueblo</span><br><br>
      <span class="circle-word">妙</span> 在我的村子里，我还可以 <span class="esp">En mi pueblo, soy pasable.</span> (talking about appearance)`,
      handwritten: `村子`,
      traditional: `村子`,
      links: [
      { char: '村子', url: 'https://forvo.com/word/%E6%9D%91%E5%AD%90/#zh' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `在我小的时候<br>
      <span class="esp">Cuando era niño.</span>`,
      handwritten: `在我小的时候`,
      traditional: `在我小的時候`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `孩子<br>
      <span class="pinyin">háizi</span><br>
      <span class="esp">niño/a (por edad); hijo/a (menor o adulto)</span><br><br>
      <span class="circle-word">奥</span> 很多很多人说我是最漂亮的孩子 <span class="esp">Mucha gente decía que yo era el/la niño/a más lindo/a.</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `哎呀<br>
      <span class="pinyin">āiyā</span><br>
      <span class="esp">Ay no!, Uy no! / Ay ya!, Argh! / Ay no, qué pena! / Ffff! (exasperado) / Ushh (juemadre) / Uuu, Ufff (sorpresa, admiración) / Ay verdad (suddenly remember)</span><br><br>
      It indicates astonishment, frustration, exasperation, embarrassment, excitement... See link above for further examples.<br>
      <span class="circle-word">秘</span> 哎呀, 我要迟到了! <span class="pinyin">āiyā, wǒ chídào le</span> <span class="esp">Sss, uy no, voy a llegar tarde</span> <span class="circle-word">着</span> 哎呀, 你别说了! <span class="esp">Ay ya! Cállese!</span>`,
      handwritten: `哎呀`,
      traditional: `哎呀`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: 'More examples', url: 'https://laoshi.io/grammar/en/12/' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `我要告诉大家<br>
      <span class="pinyin">wǒ yào gàosù dàjiā</span><br>
      <span class="esp">Quiero decirles a todos...</span>`,
      handwritten: `我要告诉大家`,
      traditional: `我要告訴大家`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `谦虚<br>
      <span class="pinyin">qiānxū</span><br>
      <span class="esp">humilde, modesto</span><br><br>
      <span class="circle-word">囍</span> 你不用太谦虚, 我是来向你学习的 <span class="pinyin">nǐ bùyòng tài qiānxū, wǒ shì lái xiàng nǐ xuéxí</span> <span class="esp">No tiene por qué ser tan modesto, yo estoy aquí es para aprender de usted.</span> <span class="unpack">⟨WHERE</span> 是... 的 emphasizes "it's learning what I'm here for anyways"<span class="unpack">⟩</span> <span class="circle-word">㐂</span> 他这个人很谦虚 <span class="esp">Él es una persona muy humilde / Él, como persona, es muy humilde.</span>`,
      handwritten: `谦虚`,
      traditional: `謙虛`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `бесславный <span class="esp">ignominioso, sin glorio, infame</span><br>
      A good collocation is бесславный конец = un triste final<br>
      <span class="star">☆</span> Это был бесславный конец несчастного з<span class="stress-y">у</span>мера. <span class="esp">Fue el triste final / final sin gloria de un zoomer (generación Z) desafortunado.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `А конца-то и не показали. <span class="esp">Y el final ni siquiera lo mostraron.</span><br>
      Here, the -то here is emphatic, highlighting конец as the topic, like "the ending, of all things" --> "justo el final"`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `несчастный случай <span class="esp">accidente, muerte accidental</span>
      Used when someone has falled out of the window, drowned, etc., and the death of the person was due to an accident. Rarely used for car crashes. It's used when the accident or incident wasn't caused by or related to you.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `несчастный человек <span class="esp">persona infeliz, pobre hombre</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `несчастный вид <span class="esp">aspecto triste</span><br>
      <span class="star">☆</span> Так почему у тебя такой несчастный вид? <span class="esp">Entonces por qué la cara larga?</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `прост<span class="stress">а</span>та <span class="esp">próstata</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `к<span class="stress">а</span>пля <span class="esp">gota</span><br>
      <span class="star">☆</span> Капля воды/крови/пота... <span class="esp">Gota de agua/sangre/sudor... </span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianLinks: [
      { char: 'капля', url: 'https://ru.wiktionary.org/wiki/%D0%BA%D0%B0%D0%BF%D0%BB%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `даров<span class="stress">а</span>ние <span class="esp">talento, don; pridigio (=persona)</span><br>
      <span class="star">☆</span> У этой девочки редкое музыкальное дарование. <span class="esp">Esta niña tiene un talento inusual para la música.</span> <span class="star">☦</span> <span class="stress">Ю</span>ное дарование в музыке. <span class="esp">Un niño prodigio en la música.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `т<span class="stress">я</span>га <span class="esp">empuje, deseo, anhelo, ansia; empuje/tracción/propulsión (de un motor)</span><br>
      <span class="star">☆</span> У него дикая тяга к знаниям. <span class="esp">Tiene en gran deseo por aprender.</span> <span class="star">☦</span> Я не понимаю эту тягу к сладкому. <span class="esp">No entiendo ese antojo por lo dulce.</span> <span class="star">☆</span> Тяга двигателя. <span class="esp">Potencia del motor.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `прит<span class="stress">о</span>к <span class="esp">flujo, afluencia</span><br>
      There is приток реки = afluente.<br>
      <span class="star">☆</span> Ограничения на приток инностраного капитала. <span class="esp">Restricciones al flujo de capital extranjero.</span> <span class="star">☦</span> Приток инвестиций/средств/б<span class="stress">е</span>женцев... <span class="esp">Flujo/Afluencia de inversiones/fondos/refugiados...</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `отб<span class="stress">о</span>р <span class="esp">selección, preselección</span><br>
      <span class="star">☆</span> Осуществлялся отбор лучших произведений для показа. <span class="esp">Se hizo/realizó una selección de las mejores obras para exhibir.</span> <span class="star">☦</span> Естественный отбор не прощает. <span class="esp">La selección natural no perdona.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `весьм<span class="stress">а</span> (книжн.) <span class="esp">muy, sumamente</span><br>
      <span class="star">☆</span> В таких случаях весьма вероятно краткоср<span class="stress">о</span>чное падение рентабельности. <span class="esp">Por lo tanto, es muy probable una caída de la rentabilidad a corto plazo.</span> <span class="star">☦</span> По той же причине весьма турдно... <span class="esp">Por esa misma razón, es muy difícil...</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `ебл<span class="stress">а</span>н <span class="esp">huevón, güeva, carechimba</span><br>
      = It describes an incredibly stupid, incompetent, or highly annoying person. Used among friends, or to insult someone.<br>
      <span class="star">☆</span> Это еблан, который видимо ничего не знает. <span class="esp">Ese es un huevón/güeva que se ve que no sabe nada.</span> <span class="star">☦</span> Ну ты и еблан. <span class="esp">Ud. lo que es es una güeva.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: `笑死 (slang)<br>
      <span class="pinyin">xiàosǐ</span><br>
      <span class="esp">qué caja!, me meo!, morirse de la risa</span><br><br>
      <span class="circle-word">亖</span> 笑死我了 <span class="esp">Sí me hizo tirar caja!</span> <span class="circle-word">兲</span> 这个电视节目笑死我了 <span class="pinyin">zhègè diànshì jiémù</span> <span class="esp">Ese programa es una caja.</span> `,
      handwritten: `笑死`,
      traditional: `笑死`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `占位<br>
      <span class="pinyin">zhànwèi</span><br>
      <span class="esp">guardar el puesto</span><br>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `季<br>
      <span class="pinyin">jì</span><br>
      <span class="esp">temporada</span><br><br>
      <span class="circle-word">囍</span> 第四季呢? <span class="pinyin">dìsì jì ne?</span> <span class="esp">Y la cuarta temporada?</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `还得<br>
      <span class="pinyin">háiděi</span><br>
      <span class="esp">aún así; también</span><br><br>
      <span class="circle-word">囍</span> 我还得写作业呢 <span class="pinyin">wǒ háiděi xiě zuòyè ne</span> <span class="esp">Aún así tengo que hacer la tarea.</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `也太<br>
      <span class="pinyin">yětài</span><br>
      <span class="esp">tan, ser/hacer todo +adj.</span><br>br>
      There's the "也太 + verb/adj. + 了 (+ 吧)<br><br>
      <span class="circle-word">囍</span> 这也太快了! <span class="esp">Eso es todo rápido!</span> <span class="circle-word">囍</span> 他走路也太慢了吧! <span class="pinyin">tā zǒulù yětài màn le ba</span> <span class="esp">Camina todo lento!</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `一直<br>
      <span class="pinyin">yīzhí</span><br>
      <span class="esp">siempre, todo este tiempo, hace rato</span><br><br>
      <span class="circle-word">囍</span> 我一直想要这款耳机 <span class="pinyin">wǒ yiīzhí xiǎoyào zhèkuǎn ěrjī</span> <span class="esp">Hace rato he querido esos audífonos.</span> <span class="unpack">⟨WHERE</span> 款 classifier for versions/models of a product<span class="unpack">⟩</span> <span class="circle-word">囍</span> 你是俄罗斯人啊? 我一直以为你是美国人 <span class="pinyin">nǐ shì éluósī rén a? nǐ yīzhí yǐwèi nǐ shì měiguó rén</span> <span class="esp">Ud. es ruso? Yo todo el rato pensando que era estadounidense.</span> <span class="unpack">⟨WHERE</span> 以为 mistakenly think<span class="unpack">⟩</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `Hey everyone, <u>just checking who's already chipped in</u> — I'm trying to see who hasn't <u>sent their share</u> yet.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `зап<span class="stress">о</span>мниться <span class="esp">quedar grabado (en la memoria), ser recordado (por)</span><br>
      <span class="star">☆</span> Таким н запомнлся многим из знавших его. <span class="esp">Así le recuerdan muchas de las personas que lo conocían.</span> <span class="star">☦</span> Мне на всю жизнь запомнился мем, что "если..." <span class="esp">A mí se me quedó grabado ese meme que "si..."</span> <span class="star">☆</span> Мне запомнился случай с одной женщиной... <span class="esp">Recuerdo el caso de una mujer...</span> <span class="star">☦</span> Он запомнился зрителям своей ролью в том сериале. <span class="esp">Se le quedó grabado al público por su papel en esa serie.</span> <span class="star">☆</span> Этот момент запомнился мне навсегда. <span class="star">☦</span> Я хочу запомниться тебе. <span class="esp">Quiero quedar en tu memoria/que me recuerdes.</span>`,
      inflection: `<span class="aspect">несов:</span> запомин<span class="stress">а</span>ться <span class="aspect">сов:</span> зап<span class="stress">о</span>мниться`,
      russianLinks: [
      { char: 'запомниться', url: 'https://ru.wiktionary.org/wiki/%D0%B7%D0%B0%D0%BF%D0%BE%D0%BC%D0%BD%D0%B8%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `легковоспламеняющийся / гор<span class="stress">ю</span>чий <span class="esp">inflamable / combustible</span><br>
      <span class="star">☆</span> Горючий материал. <span class="star">☦</span> Горючий состав. <span class="esp">Compuesto inflamable.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `ф<span class="stress">а</span>кел <span class="esp">antorcha</span><br>
      <span class="star">☆</span> Этот факел теперь в наших руках. <span class="esp">Esa antorcha ahora está en nuestras manos.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://fb.ru/misc/i/thumb/a/2/5/8/6/9/5/0/2586950.jpg',
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `горячий <span class="esp">caliente, ardiente</span><br>
      <span class="star">☆</span> Кофе ещё горячий. <span class="esp">El café todavía está caliente.</span> <span class="star">☦</span> Пей, пока горячее. <span class="esp">Tome mientras esté caliente.</span> <span class="star">☆</span> Горячая вода. <span class="esp">Agua caliente.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `сомнев<span class="stress">а</span>ться (в + пред. п.) <span class="esp">dudar</span><br>
      <span class="star">☆</span> Я сомневаюсь, что его кто-то не видел из моего поколения. <span class="esp">Dudo que alguien de mi generación lo conozca.</span> <span class="star">☦</span> Стала сомневаться, правильно ли я делаю. <span class="esp">Comienzo a dudar de si estoy haciendo lo correcto.</span> <span class="star">☆</span> Я начинаю сомневаться, насколько они полезны для города. <span class="star">☦</span> Не сомневайся в своём решении.`,
      inflection: `<span class="aspect">несов:</span> сомнев<span class="stress">а</span>ться <span class="aspect">сов:</span> усомн<span class="stress">и</span>ться`,
      russianLinks: [
      { char: 'усомниться', url: 'https://ru.wiktionary.org/wiki/%D1%83%D1%81%D0%BE%D0%BC%D0%BD%D0%B8%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `ж<span class="stress">а</span>рить <span class="esp">fritar, freír</span><br>
      <span class="star">☆</span> Пожарить картошку. <span class="esp">Fritar papas.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianLinks: [
      { char: 'жарить', url: 'https://ru.wiktionary.org/wiki/%D0%B6%D0%B0%D1%80%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `рак<span class="stress">о</span>вина <span class="esp">lavamanos; lavaplatos</span><br>
      It's primarily associated with the bathroom sink, but in everyday speech, many people do use it for the kitchen sink as well. But there's a more dedicated word for the kitchen sink: мойка.<br>
      <span class="star">☆</span> Положи в раковину. <span class="esp">Póngalo en el lavaplatos.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://upload.wikimedia.org/wikipedia/commons/2/2d/Umywalka_Nova_Top_Kolo.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original',
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `периодичность <span class="esp">periodicidad</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Verbs with 'бегать':<br><br>
      <span class="sickle">☭</span> б<span class="stress">е</span>гать <span class="esp">correr; pasar/correr de un lugar a otro</span> (general, done in a longer period of time or when it happens regularly)<br>
      <span class="star">☆</span> Я люблю бегать по утрам. <span class="star">☦</span> Я буду бегать завтра на совернов<span class="stress">а</span>ниях. <span class="esp">Voy a correr mañana en las competiciones.</span> <span class="star">☆</span> Мне сегодня пришлось очень много бегать. <span class="star">☦</span> Хватит бегать по с<span class="stress">а</span>ду! <span class="esp">Dejen de correr en el jardín!</span> <span class="star">☆</span> Я должен бегать на тренировках. <span class="esp">Tengo que correr en los entrenamientos.</span> <span class="star">☦</span> Я сегодня целый день бегаю по магазинам. <span class="esp">He estado todo el día de tienda en tienda.</span> <span class="star">☆</span> Дети любят бегать босиком. <span class="esp">A los niños les encanta correr descalzos.</span><br>
      <span class="sickle">☭</span> бежать (двувидовой) <span class="esp">correr</span> (more specific or concrete, and it happens at the time of being said(?))<br>
      <span class="star">☆</span> Бежать дистанцию. <span class="esp">Correr una distancia.</span> <span class="star">☦</span> Бег<span class="stress">и</span> на остановку. <span class="esp">Corra a la estación.</span> <span class="star">☆</span> Мы можем опоздать! Нам надо бежать, чтобы успеть. <span class="esp">Puede que lleguemos tarde! Hay que correr para llegar a tiempo.</span> <span class="star">☦</span> Долго ещё бежать? <span class="esp">Hay que correr más?</span> <span class="star">☆</span> Бег<span class="stress">у</span> уже полчаса. <span class="esp">Ya hace media hora que estoy corriendo.</span> <span class="star">☦</span> Вам некуда бежать. <span class="esp">No tienen más a dónde ir.</span> <span class="star">☆</span> Он бежит справа налево. <span class="esp">Está corriendo/Corre de derecha a izquierda.</span> <span class="star">☦</span> Вчера он бежал от полиции. <span class="esp">Ayer se escapó/huyó de la policía.</span> <span class="star">☆</span> Можно ли бежать быстрее, если бегать как Наруто?<br>
      <span class="sickle">☭</span> сбег<span class="stress">а</span>ть <span class="esp">escapar, huir; bajar corriendo</span><br>
      NOTE: When meaning "correr a hacer algo y regresar", the stress shifts onto е --> сб<span class="stress">е</span>гать.<br>
      <span class="star">☆</span> Тебе не сбежать. <span class="esp">No puedes escapar.</span> <span class="star">☦</span> Сб<span class="stress">е</span>гай закрой дверь. <span class="esp">Corra y cierre la puerta.</span> <span class="star">☆</span> Я могу сб<span class="stress">е</span>гать за хлебом. <span class="esp">Puedo ir rápido por (un) pan.</span> <span class="star">☦</span> Сб<span class="stress">е</span>гать в аптеку. <span class="esp">Ir corriendo a la farmacia.</span> <span class="star">☆</span> Он сбежал вниз по лестнице. <span class="esp">Bajó corriendo por las escalas.</span><br>
      <span class="sickle">☭</span> убег<span class="stress">а</span>ть <span class="esp">correr, huir, volársele a alguien; regarse (la leche, la sopa al calentarse)</span><br>
      This and сбегать are interchangeable in the sense of "running away from sb or sth", but сбегать adds a secretive/cowardly connotation of running away, while убегать seems more neutral.<br>
      <span class="star">☆</span> Ты от меня не убежишь. <span class="esp">No te me vas a escapar.</span> <span class="star">☦</span> Убежать от злой собаки. <span class="esp">Correr de un perro bravo.</span> <span class="star">☆</span> Убежать от проблем. <span class="star">☦</span> Убежать от грабителя. <span class="esp">Volársele a un ladrón.</span> <span class="star">☆</span> Молоко убежало. <span class="esp">Se regó la leche.</span> <span class="star">☦</span> Смотри, суп убегает! <span class="esp">Vea, se está regando la sopa!</span>`,
      inflection: `<span class="aspect">несов:</span> б<span class="stress">е</span>гать
      <span class="aspect">несов:</span> беж<span class="stress">а</span>ть <span class="aspect">сов:</span> беж<span class="stress">а</span>ть
      <span class="aspect">несов:</span> сбег<span class="stress">а</span>ть <span class="aspect">сов:</span> сбеж<span class="stress">а</span>ть
      <span class="aspect">несов:</span> убег<span class="stress">а</span>ть <span class="aspect">сов:</span> убеж<span class="stress">а</span>ть`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: 'бегать', url: 'https://ru.wiktionary.org/wiki/%D0%B1%D0%B5%D0%B3%D0%B0%D1%82%D1%8C' },
      { char: 'сбежать', url: 'https://ru.wiktionary.org/wiki/%D1%81%D0%B1%D0%B5%D0%B6%D0%B0%D1%82%D1%8C' },
      { char: 'убежать', url: 'https://ru.wiktionary.org/wiki/%D1%83%D0%B1%D0%B5%D0%B6%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: `聊天<br>
      <span class="esp">hablar, charlar, chatear</span><br><br>
      It distinguishes from 聊 in that 聊天 is used when describing the fact that someone talks or is talking to someone else and in a casual way. When the topic is mentioned, just use 聊<br>
      <span class="circle-word">囍</span> 我昨晚跟我朋友聊天 <span class="pinyin">wǒ zuówǎn gēn wǒ péngyou liáotiān</span> <span class="esp">Anoche estuve hablando/hablé con unos amigos.</span> <span class="circle-word">囍</span> 别聊天了, 快工作 <span class="pinyin">bié liáotiān le, kuài gōngzuò</span> <span class="esp">Dejen de hablar, vuelvan a trabajar.</span> <span class="circle-word">囍</span> 跟我们聊天的时候都是: "..." <span class="esp">Pero cuando hablan con nosotras, siempre dice, "..."</span>`,
      handwritten: `聊天`,
      traditional: `聊天`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `都是<br><br>
      Used to say something habitually happens that way, especially a recurrent quote. Like, "he always says" or "he's like".<br>
      <span class="circle-word">囍</span> 他回我消息都是:「嗯」 <span class="esp">Él cada vez que me responde es como, "Mmm".</span> <span class="circle-word">囍</span> 他每次都是... <span class="esp">Él (siempre) es como...</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">come to light / surface</span> ☜ <span class="esp">salir a la luz</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The tape came to light, revealing that he had offered bribes in exchange for public contracts.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">de la talla de, al mismo nivel de</span><br>
      <span class="title">on par with</span><br>
      <span class="title">of the caliber of</span><br>
      <span class="title">in the same league as</span><br>
      <span class="skull">☠︎︎</span> <span class="example">There's no one on par with Messi.</span> <span class="skull">☠︎︎</span> <span class="example">He's a writer on par with Eduardo Galeano.</span> <span class="skull">☠︎︎</span> <span class="example">His new movie is okay, but it's not in the same league as his earlier masterpieces.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">Tengo una bacteria en el estómago.</span><br>
      - I have a bacterial infection in my stomach.<br>
      - I have a stomach bug.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">vacuum insulation</span> ☜ <span class="esp">aislamiento al vacío</span><br>
      <span class="title">vacuum-packed</span> ☜ <span class="esp">empacado al vacío</span><br>
      <span class="title">thermal insulation</span> ☜ <span class="esp">aislamiento térmico</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">overstate, blow out of proportion</span> <span class="esp">sobredimensionar</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Don't overstate the problem. Don't blow it out of proportion.</span> <span class="skull">☠︎︎</span> <span class="example">He blew the criticism out of proportion.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `The is the first time I made a promo / graphic / promotional graphic for Otra República.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `I was holding it, but a strong gust of wind <u>ripped it out of</u> / <u>blew it out of</u> / <u>snatched it from</u> my hands`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">adelgazar</span><br>
      <span class="title">get thin</span><br>
      <span class="title">lose weight</span><br>
      <span class="title">slim down</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I've gained 15 pounds over the last few months. I really need to slim down.</span> <span class="skull">☠︎︎</span> <span class="example">Wow, Ginger looks like she lost some weight. She really slimmed down.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">Tuve una noche perros.</span><br>
      <span class="title">I had a hell of a night</span> <span class="or">or</span> <span class="title">I had a rough night</span> <span class="or">or</span> <span class="title">I had a night from hell</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">me fue como perro en misa</span><br>
      - <span class="title">It went terribly for me</span><br>
      - <span class="title">I had a rough time of it</span><br>
      - <span class="title">I (totally) bombed</span> (performance, test, doing sth badly) <span class="usage">(slang)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I bombed my piano recital today.</span> <span class="skull">☠︎︎</span> <span class="example">I bombed that calculus test yesterday.</span> <span class="skull">☠︎︎</span> <span class="example">I bombed it.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">be out of one's element</span> <span class="or">or</span> <span class="title">like a fish out of water</span> ☜ <span class="esp">sentirse incómodo</span><br>
      = out of place, you don't belong, or not used to it.<br>
      <span class="skull">☠︎︎</span> <span class="example">I felt like a fish out of water when I visited Japan. It is so different from Colombia.</span> <span class="skull">☠︎︎</span> <span class="example">As an introverted person, attending large parties is always being out of my element.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">impending</span> ☜ <span class="usage">(formal)</span> <span class="esp">inminente, latente</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Dark clouds warned of an impending storm.</span> <span class="skull">☠︎︎</span> <span class="example">The town prepared for an impending disaster.</span> <span class="skull">☠︎︎</span> <span class="example">He didn't study for the exam, ignoring the impending consequences of failing.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<u>Just so you know</u>, the meeting starts at 9.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">here's the kicker</span> ☜ <span class="esp">y aquí está el truco, el quid del asunto, y aquí viene lo bueno</span><br>
      Other variants are "the kicker is...", "that's the kicker", "the real kicker is..."<br>
      <span class="skull">☠︎︎</span> <span class="example">I just didn't understand why she was being so secretive. Well, here's the kicker — she had been using the account to steal money for years!</span> <span class="skull">☠︎︎</span> <span class="example">The tickets are free, but the kicker is that you have to wait in line for six hours.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">cut and dried/dry</span> ☜ <span class="esp">claro y simple</span><br>
      = The main meaning is to be simple, straightforward and without complication. The "dry" variant is less common.<br>
      <span class="skull">☠︎︎</span> <span class="example">I've heard a lot of people say, "If he's giving you mixed signals, he's just not that into you". But is it really that cut and dry?</span> <span class="skull">☠︎︎</span> <span class="example">That the US or Canada will win the women's hockey tournament is cut and dried.</span> <span class="skull">☠︎︎</span> <span class="example">The answer is cut and dried. (= clear and implicitly obvious)</span> <span class="skull">☠︎︎</span> <span class="example">The rules are cut and dry.</span> <span class="skull">☠︎︎</span> <span class="example">The championship is not that cut and dry. (=not decided yet)</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">straight/strait-laced</span> ☜ <span class="esp">puritano, conservador, persona muy correcta/cuadrada</span><br>
      = someone who is excessively strict about morals or manners.<br>
      <span class="skull">☠︎︎</span> <span class="example">Don't be so strait-laced — it's just a joke.</span> <span class="skull">☠︎︎</span> <span class="example">A strait-laced upbringing.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">be on a roll</span> ☜ <span class="esp">estar en racha, estar imparable</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I've finished all my studies and passed almost everything. I'm on a roll.</span> <span class="skull">☠︎︎</span> [I'm writing the test and so far I'm finding it very easy, so I might think to myself:] <span class="example">I'm on a roll.</span> <span class="skull">☠︎︎</span> <span class="example">The team is on a roll — they've won five in a row.</span> <span class="skull">☠︎︎</span> <span class="example">She's been on a roll lately with her business.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">slushie</span> ☜ <span class="esp">raspado</span><br>`,
      englishImages: [
      'https://www.seededatthetable.com/wp-content/uploads/2020/05/How-to-Make-a-Slushie-UPDATE-5.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">book launch</span> ☜ <span class="esp">presentación de un libro</span><br>
      = A celebratory event marking a new book entering the market.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">condicionar (una respuesta)</span><br>
      - <span class="title">condition</span><br>
      - <span class="title">influence</span><br>
      - <span class="title">bias</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The wording of the question conditioned/influenced/biased the response.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `I was assaulted (=<span class="esp">fui agredida</span>) by a "friend", I went to the police and <u>warned</u> other friends <u>about</u> him.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">assault</span> ☜ <span class="esp">agresión, ataque</span> (when talking about rape, harassment, attack, etc.)<br>
      <span class="skull">☠︎︎</span> <span class="example">I was unconscious at the time of the assault.</span> <span class="skull">☠︎︎</span> <span class="example">Survivor of many assaults here.</span> <span class="skull">☠︎︎</span> <span class="example">I was assaulted by a police officer.</span> <span class="skull">☠︎︎</span> <span class="example">It can be a really traumatizing thing to be assaulted.</span> <span class="skull">☠︎︎</span> <span class="example">Everyone was shocked when the teacher was <u>charged with</u> assault.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">lead someone on</span> ☜ <span class="esp">darle a alguien falsas esperanzas (dating)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I've felt led on a lot in my life.</span> <span class="esp">Me he sentido engañado muchas veces en mi vida.</span> <span class="skull">☠︎︎</span> <span class="example">She told me I shouldn't have led her on.</span> <span class="skull">☠︎︎</span> <span class="example">My friend was led on and found out the guy was flirting with other girls, too.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">ensangrentado</span><br>
      - <span class="title">bloody / bloodstained</span><br>
      - <span class="title">covered in blood</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The found a bloodstained/bloody knife.</span> <span class="skull">☠︎︎</span> <span class="example">His hands were covered in blood.</span> <span class="skull">☠︎︎</span> <span class="example">The shirt was bloodstained.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">leave on good terms</span> ☜ <span class="esp">terminar bien (una relación o un trabajo)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">It bothers me that we didn't leave each other on good terms / didn't leave (things) on good terms.</span> <span class="skull">☠︎︎</span> <span class="example">She made sure to leave on good terms with her colleagues, expressing her gratitude, and offering to stay in touch.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">foresight</span> ☜ <span class="esp">previsión, visión de futuro, clarividencia</span><br>
      <span class="skull">☠︎︎</span> <span class="example">She had the foresight to invest early.</span> <span class="skull">☠︎︎</span> <span class="example">It takes foresight to plan for retirement.</span> <span class="skull">☠︎︎</span> <span class="example">With a little foresight, we could've avoided this.</span> <span class="skull">☠︎︎</span> <span class="example">Our transport system, for whatever reasons—lack of foresight or lack of resources—has been allowed to decline too long.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">press charges</span> ☜ <span class="esp">presentar cargos</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `Most of the reason has already been said, <u>but I'll add to</u> (=<span class="esp">pero agregaré/añadiré</span>) why they do it when <u>said</u> person is now famous/rich/etc.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">build up</span> ☜ <span class="esp">agarrar, coger, reunir (coraje, confianza, etc.); construir (fortuna)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">It took her a while to build up confidence to start public speaking.</span> <span class="skull">☠︎︎</span> <span class="example">It's just when the victim builds up enough courage to do so.</span> <span class="esp">Es solo cuando la víctima reúne la valentía suficiente para hacerlo.</span> <span class="skull">☠︎︎</span> <span class="example">He built up his fortuna <u>from the ground up</u>.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">from the ground up</span> ☜ <span class="esp">desde abajo</span><br>
      <span class="skull">☠︎︎</span> <span class="example">He worked his way from the ground up.</span> (=started at the bottom and worked his way up) <span class="skull">☠︎︎</span> <span class="example">The kitchen has just been remodeled from the ground up.</span> <span class="skull">☠︎︎</span> <span class="example">She learned the business from the ground up, so she understand every single department.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">entry-level job</span> ☜ <span class="esp">puesto básico</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `They drag their feet on that, <u>and yet, how easily</u> they act when it suits them.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `A guy I'm dating told me he was reported for rape 10 months of <u>knowing each other</u> (=<span class="esp">10 meses de conocernos</span>).`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `It puts them in a <u>position of power over others</u>. And later, they become <u>leagues more powerful</u> through fame and money.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">come easy to someone</span> ☜ <span class="esp">resultarle fácil a alguien</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Math comes easy to her.</span> <span class="skull">☠︎︎</span> <span class="example">Speaking in public doesn't come easy to me.</span> <span class="skull">☠︎︎</span> <span class="example">Sucess doesn't come asy.</span> <span class="skull">☠︎︎</span> <span class="example">It comes easy to him because he's been doing it for years.</span> <span class="skull">☠︎︎</span> <span class="example">It's hard to talk about it for those who talking doesn't come easy to.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">what's in your mind</span> ☜ <span class="esp">qué está pensando, qué tiene en mente</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Who knows what's in her mind.</span> <span class="esp">Quién sabe lo que se le pasará por la cabeza.</span> <span class="skull">☠︎︎</span> <span class="example">What's in your mind for the project?</span> <span class="esp">Qué tiene ud. en mente para el proyecto?</span> <span class="skull">☠︎︎</span> <span class="example">I can't tell what's in his mind.</span> <span class="esp">No sé qué está pasando.</span> <span class="skull">☠︎︎</span> <span class="example">Not trying to bring a racial /ˈreɪʃəl/ controversy or anything, but I'm trying to understand what's in your mind to even make doing braids such a big deal.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">braids</span> ☜ <span class="esp">trenzas</span><br>
      <span class="title">dreads</span> <span class="or">or</span> <span class="title">dreadlocks</span> <span class="or">or</span> <span class="title">locs</span> ☜ <span class="esp">rastas</span><br>`,
      englishImages: [
      'https://www.salonnayana.in/editorial/mens-braids-bangalore/01-cornrows-fade.webp',
      'https://i.pinimg.com/736x/91/2e/55/912e557ae15b0768f848e6e60e22cb06.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">hateful</span> ☜ <span class="esp">odioso, detestable</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Washing the dishes is a hateful task.</span> <span class="skull">☠︎︎</span> <span class="example">Lots of people enjoy complaining, being hateful and feeling victimized.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">hearing</span> ☜ <span class="esp">audiencia</span><br>
      <span class="skull">☠︎︎</span> <span class="example">A t-shirt is not appropriate attire for a court hearing.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">attire</span> ☜ <span class="esp">traje, vestido, vestimenta</span><br>
      = Implies that what the person is wearing is especially formal or high-quality or beautiful in some way.<br>
      <span class="skull">☠︎︎</span> <span class="example">You are required to wear formal attire to prom.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `动不动就<br>
      <span class="pinyin">dòngbudòngjiù</span><br>
      <span class="esp">a toda hora, mantenerse (=siempre); por/con nada (=fácilmente)</spanu<br><br>
      It carries a negative emotion.<br>
      <span class="circle-word">囍</span> 小孩子动不动就生病 <span class="pinyin">xiǎo háizi dòngbudòng jiù shēngbìng</span> <span class="esp">Los niños/bebés se enferman con nada.</span> <span class="circle-word">囍</span> 你不要动不动生气 <span class="pinyin">nǐ bù yào dòngbudòng shēngqì</span> <span class="esp">No se vaya a enojar por nada!</span> <span class="circle-word">囍</span> 你动不动就哭 <span class="pinyin">nǐ dòngbudòng jiù kū</span> <span class="esp">Usted llora por nada.</span>`,
      handwritten: `动不动`,
      traditional: `動不動`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `有事没事就<br>
      <span class="pinyin">yǒushìméishìjiù</span><br>
      <span class="esp">a toda hora, siempre</span><br><br>
      <span class="circle-word">囍</span> 别有事没事就刷手机, 对眼睛不好 <span class="pinyin">bié yǒushìméishìjiù shuā shǒujī, duì yǎnjing bùhǎo</span> <span class="esp">No esté todo el día en el celular, es malo para los ojos.</span> <span class="unpack">⟨WHERE</span> 刷 scroll; 对 for/toward; 眼睛 eye<span class="unpack">⟩</span>`,
      handwritten: `有事没事`,
      traditional: `有事沒事`,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `真是受不了 | 烦死了<br>
      <span class="pinyin">zhēnshìshouliǎo | fánsǐle<span><br>
      <span class="esp">qué pereza/jartera/mamera!</span><br><br>
      <span class="circle-word">囍</span> 你动不动就生气, 真是受不了<span class="pinyin">nǐ dòngbudòng jiù shēngqì, zhēnshìshòubuliǎo</span> <span class="esp">Usted se enoja por nada, qué pereza!</span> <span class="circle-word">囍</span> 那首歌烦死了 <span class="pinyin">nàshǒu gē fánsǐle</span> <span class="esp">Qué pereza esa canción!</span> <span class="circle-word">囍</span> 排队排了一小时, 烦死了 <span class="pinyin">páiduì pái le yī xiǎoshí</span> <span class="esp">Una hora haciendo fila, qué mamera!</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">co-opt</span> ☜ <span class="esp">apropiarse de; cooptar</span><br>
      = steal something intangible, and pass it off as your own.<br>
      <span class="skull">☠︎︎</span> <span class="example">Can't some people just have something that is theirs that isn't co-opted?</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `White people, <u>such as myself</u> don't need...`,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `The Kardashians came and got a bunch of plastic surgery to emulate our [black] bodies, and <u>stuff fillers into their lips</u>, and suddently it's trendy to have "black" bodies and features despite us being <u>tormented</u> about them for literally hundreds of years.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">nail tech</span> ☜ <span class="esp">manicurista</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">carry a lot of baggage</span> ☜ <span class="esp">cargar con muchos traumas</span><br>
      <span class="skull">☠︎︎</span> <span class="example">He carries a lot of baggage from his childhood.</span> <span class="skull">☠︎︎</span> <span class="example">We all carry some baggage.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">enredarse</span><br>
      - <span class="title">get tangled up / tangled</span> (phisically; talking)<br>
      - <span class="title">get mixed up in / caught up in</span> (problems)<br>
      - <span class="title">get involved with</span> (love)<br>
      <span class="skull">☠︎︎</span> <span class="example">The cable got tangled.</span> <span class="skull">☠︎︎</span> <span class="example">My hair got tangled.</span> <span class="skull">☠︎︎</span> <span class="example">I got tangled up explaining.</span> <span class="skull">☠︎︎</span> <span class="example">He got up mixed up in a problem.</span> <span class="skull">☠︎︎</span> <span class="example">I got (all) tangled up with the boxes.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">descent</span> /dɪˈsɛnt/ ☜ <span class="esp">descenso; pendiente, cuesta; linaje, ascendencia</span><br>
      <span class="skull">☠︎︎</span> <span class="example">From the airport, she watched the airplane's descent onto the runway.</span> <span class="skull">☠︎︎</span> <span class="skull">☠︎︎</span> <span class="example">The plane's descent was turbulent /ˈtɝbjələnt/.</span> <span class="skull">☠︎︎</span> <span class="example">Descents on escalators scare me.</span> <span class="esp">Pendientes en escaleras eléctricas me dan miedo.</span> <span class="example">You see a black person—African descent—with a blond hair... there's something fishy in it.</span> <span class="skull">☠︎︎</span> <span class="example">Emily claims she is of noble descent.</span> <span class="skull">☠︎︎</span> <span class="example">I am of Mexican descent.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      ],
      russian: `спустя <span class="esp">después, luego</span><br>
      <span class="star">☆</span> Спустя год он понял, что не может с ней уж<span class="stress">и</span>ться. <span class="esp">Luego de un año, se dio cuenta que no podía convivir/llevarse bien con ella.</span> <span class="star">☦</span> Спустя неделю я пошёл на попр<span class="stress">а</span>вку. <span class="esp">Luego de una semana me he ido recuperando. (=de una enfermedad)</span> <span class="star">☆</span> Они встретились спустя 5 лет.`,
      inflection: `<span class="aspect">несов:</span> ужив<span class="stress">а</span>ться <span class="aspect">сов:</span> уж<span class="stress">и</span>ться`,
      russianLinks: [
      { char: 'ужиться ', url: 'https://ru.wiktionary.org/wiki/%D1%83%D0%B6%D0%B8%D1%82%D1%8C%D1%81%D1%8F' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `голуб<span class="stress">е</span>ц<br>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJYmWG_ydcpcpHX8YFcA59a1yWBwF18W0jJmdAjVplm9tu2G5nmA-cTV0&s=10',
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `идти на попр<span class="stress">а</span>вку <span class="esp">irse recuperando, recuperarse</span><br>
      <span class="star">☆</span> Наш больной уже пошёл на поправку. <span class="esp">Nuestro paciente ya se está recuperando.</span> <span class="star">☦</span> Был болен, но сейчас уже иду на поправку. <span class="esp">He estado enfermo, pero ya me estoy recuperando.</span> <span class="star">☆</span> Рад, что ты идёшь/пошёл на поправку. (the difference is not noticeable)`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `сраный <span class="esp">hijueputa, puto, maldito</span> (very common)<br>
      <span class="star">☆</span> Я ненавижу эту сраную погоду. <span class="esp">Odio este hijueputa clima.</span> <span class="star">☦</span> Убери свои сраные игрушки. <span class="esp">Guarde esos hijueputas juguetes.</span> <span class="star">☆</span> Не знаю, как там у вас дела, а у нас запустили бургер без сраных б<span class="stress">у</span>лок. <span class="esp">No sé cómo están ustedes. Nosotros acá lanzamos una hamburguesa sin el puto pan.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `ice/skating rink <span class="or">or</span> rink`,
      englishImages: [
      'https://static01.nyt.com/images/2024/01/11/fashion/11RINK-1-thfm/11RINK-1-thfm-articleLarge.jpg?quality=75&auto=avif&disable=upscale',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">athletics rink</span> ☜ <span class="esp">pista de atletismo</span><br>`,
      englishImages: [
      'https://gallantsports.in/wp-content/uploads/2023/09/Athletic-Tracks.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `Braided hairstyles have existed in plenty of cultures, but certain styles have particular <u>significance</u> in black communities.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">discriminate against</span> ☜ <span class="esp">discriminar a</span><br>
      <span class="skull">☠︎︎</span> <span class="example">A lot of the frustration comes from black people historically being criticized or discriminated against for wearing those styles.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `What I don't understand is the idea that any particular race should <u>have exclusive rights to</u> a hairstyle.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">object (to)</span> ☜ <span class="esp">objetar, oponerse (a)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">You want to build a road through the nature reserve? Well, I object!</span> <span class="skull">☠︎︎</span> <span class="example">I wouldn't assume that the people objecting represent black people in general.</span> <span class="skull">☠︎︎</span> <span class="example">Helen objects to the plan for a new road.</span> <span class="skull">☠︎︎</span> <span class="example">The worker objected to having to work late since he wouldn't get paid for extra hours.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">nature reserve / conservation area</span> <span class="esp">reserva natural</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">flattered</span> ☜ <span class="esp">halagado</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Steve flatters himself that he's an excellent speaker.</span> <span class="skull">☠︎︎</span> <span class="example">That's so sweet. I'm flattered.</span> <span class="skull">☠︎︎</span> <span class="example">The dress flattered her figure.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">of + adj. + nature</span> <span class="or">or</span> <span class="title">adj. + in nature</span> ☜ <span class="esp">de carácter + adj.</span><br>
      <span class="skull">☠︎︎</span> <span class="example">A payment of a refundable nature.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `un ataque de = a fit + noun <span class="or">or</span> a + noun + fit<br>
      - <span class="title">a fit of laughter</span> ☜ <span class="esp">un ataque de risa</span><br>
      - <span class="title">a coughing fit</span> ☜ <span class="esp">un ataque de tos</span><br>
      - <span class="title">a hysterical fit / a fit of histerics / a meltdown</span> ☜ <span class="esp">un ataque de histeria / un colapso emocional</span><br>
      - <span class="title">a moment of madness / a bout /baʊt/ of insanity</span> ☜ <span class="esp">un ataque de locura</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">minstrel, troubadour</span> ☜ <span class="esp">juglar</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">burlap</span> ☜ <span class="esp">arpillera, yute</span><br>
      = the coarse fabric<br>
      <span class="skull">☠︎︎</span> <span class="example">A burlap sack.</span>`,
      englishImages: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpQPDZ8bOy06T-7EENHxDWqbMZPRf_dtxQAbp8LzKztQTABJGelibsD940&s=10',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `б<span class="stress-y">у</span>лка <span class="esp">pan redondo</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://www.kulina.ru/images/docs/Image/bylka.jpg',
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `б<span class="stress-y">у</span>лка-плетёнка <span class="esp">pan trenza</span><br>
      плетёная булка <span class="esp">pan trenzado</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'https://static.vkusnyblog.com/full/uploads/user_wpdmu/2019/02/comment_814808_attachment_images_1.jpg',
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Это уже слишком. <span class="esp">Esto ya es demasiado.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `расс<span class="stress">ы</span>лка <span class="esp">distribución, envío (a varios recipientes), boletín informativo</span><br>
      <span class="star">☆</span> Рассылка приглашений <span class="esp">Envío de invitaciones</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `взлом<span class="stress">а</span>ть <span class="esp">jaquear</span><br>
      <span class="star">☆</span> Меня взломали. <span class="star">☦</span> Он взломал мой пароль на фейсбуке и целый месяц выдавал себя за меня. <span class="star">☆</span> Нам придётся взломать дверь. <span class="esp">Nos va a tocar forzar/romper la puerta.</span> <span class="star">☦</span> Нам нужен человек, который может взломать зам<span class="stress">о</span>к. <span class="esp">Necesitamos a alguien que pueda abrir la cerradura.</span> <span class="star">☆</span> Взломать оборону. <span class="esp">Superar/Burlar la defensa/el sistema de defensa.</span>`,
      inflection: `<span class="aspect">несов:</span> взл<span class="stress">а</span>мывать <span class="aspect">сов:</span> взлом<span class="stress">а</span>ть`,
      russianLinks: [
      { char: 'взломать', url: 'https://ru.wiktionary.org/wiki/%D0%B2%D0%B7%D0%BB%D0%BE%D0%BC%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `с<span class="stress">а</span>ська <span class="esp">teta</span><br>
      <span class="star">☆</span> Если члена не будет, тогда ск<span class="stress">и</span>дывай сиськи.`,
      inflection: `<span class="aspect">несов:</span> скидывать <span class="aspect">сов:</span> скинуть`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `просчит<span class="stress">а</span>ть <span class="esp">calcular</span><br>
      <span class="star">☆</span> Просчитать последствия. <span class="esp">Calcular las consecuencias.</span> <span class="star">☦</span> Он поможет просчитать рентабельность будущего предприятия. <span class="esp">Ayudará a calcular la rentabilidad de la futura empresa.</span><br><br>
      <span class="sickle">☭</span> The reflexive просчитаться means "miscalculate". There's the meme "Просчитался, но где?"<br>
      <span class="star">☆</span> Не можем позволить себе просчитаться.`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Пишется слитно или разд<span class="stress">е</span>льно? <span class="esp">Se escribe junto o separado?</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `наперекос<span class="stress">я</span>к (разг.) <span class="esp">salir mal, dañarse (un plan)</span><br>
      <span class="star">☆</span> Всё пошло наперекосяк. <span class="esp">Todo salió mal.</span> <span class="star">☦</span> Чтобы план не пошёл наперекосяк, следуйте чётко всем пунктам. <span class="esp">Para que no se dañe el plan, hay que seguir todos los puntos con precisión.</span> <span class="star">☆</span> Её плохая карма проявилась, когда на работе всё стало идти наперекосяк. <span class="esp">Su mal karma se manifestó cuando todo empezó a ir mal en su trabajo.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `отчёт <span class="esp">informe, reporte</span><br>
      <span class="star">☆</span> У вас отчёт не сдан. <span class="esp">Su informe no ha sido enviado.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `synonyms for "keep and eye on":<br>
      - keep sth/sb under close watch <span class="or">or</span> keep a close watch on sth/sb<br>
      - monitor closely<br>
      - keep under surveillance /sɚˈveɪləns/<br>
      - keep close tabs on`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">hair tie</span> ☜ <span class="esp">moño, liga</span><br>`,
      englishImages: [
      'https://paisleyandsparrow.com/wp-content/uploads/2023/10/ponytail-holders-for-thing-hair-6-683x1024.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">coarse</span> /kɔrs/ ☜ <span class="esp">áspero (texture); rudo, grosero (vulgar speech or manner)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The kitten licked my hand with its coarse tongue.</span> <span class="skull">☠︎︎</span> <span class="example">A tree has coarse bark to protect the trunk.</span> <span class="skull">☠︎︎</span> <span class="example">Coarse jokes/language.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">hoarse</span> /hɔrs/ ☜ <span class="esp">(voz) ronca</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Amy's voice was hoarse after singing all night.</span> <span class="skull">☠︎︎</span> <span class="example">I have a sore throat and my voice is hoarse.</span> <span class="skull">☠︎︎</span> <span class="example">I'm hoarse from so much laughing and singing last night.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">bandana</span> ☜ <span class="esp">pañoleta</span><br>`,
      englishImages: [
      'https://m.media-amazon.com/images/I/71Hz6yqFShL._AC_UY1100_.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">shawl</span> /ʃɔl/ ☜ <span class="esp">chal</span><br>`,
      englishImages: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjI6wMhUyfqdB2nn0eboq504xP8QdY5mmYQaymXGI8WyKLbQczl2kc58J_&s=10',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">headscarf</span> ☜ <span class="esp">pañuelo, pañoleta</span><br>`,
      englishImages: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS86LCmxzsH92xwXc7X872WjnU9yhe1CND_AJfGyub0nVLD5-U3R3umU9c&s=10',
      'https://elizabetta.net/cdn/shop/files/womens-luxury-silk-head-scarf-iris_2048x.jpg?v=1744855991'
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">pointers</span> ☜ <span class="esp">indicaciones, orientación, guía</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I know all 3 mean "to understand" in one form or another, but what makes them different? I'd love some pointers as to which context is more suitable for one versus the other.</span> <span class="skull">☠︎︎</span> <span class="example">The food expert gave some good pointers on making better salads.</span> <span class="skull">☠︎︎</span> <span class="example">Before you start your job search, here are some pointers on writing an effective résumé /ˈrɛzumeɪ/.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">half measures</span> ☜ <span class="esp">medias tintas, tibiezas, medidas parciales, con timidez</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The police must make every effort to catch the murderer. No half measures!</span> <span class="skull">☠︎︎</span> <span class="example">He promised to help me, but it was only half measured.</span> <span class="skull">☠︎︎</span> <span class="example">He will not earn that promotion with half measures. He needs to work hard every day.</span> <span class="skull">☠︎︎</span> <span class="example">Half measures will not fix the health care system.</span> <span class="skull">☠︎︎</span> <span class="example">When I catch a cold, it doesn't do half measures.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">and sure enough</span> ☜ <span class="esp">y efectivamente</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I thought it would rain today, and sure enough, it did!</span> <span class="skull">☠︎︎</span> <span class="example">You said she would cry at that movie, and sure enough... she needed two packs of tissues.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">hedge</span> ☜ <span class="esp">seto</span><br>
      <span class="skull">☠︎︎</span> <span class="example">—Can you help me clean my garage tomorrow? —Sure enough! Only if you help me clip those hedges next day.</span>`,
      englishImages: [
      'https://www.gardenersdream.co.uk/cdn/shop/articles/yellow-house-green-hedge-number-16_197ec836-a87e-4004-8656-7c13b5c89c66.jpg?v=1739537525',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">full on</span> ☜ <span class="esp">mero, intenso, total (adj.); a tope (adv.)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I have a full-on headache right now.</span> <span class="skull">☠︎︎</span> <span class="example">The light drizzle turned into full-on rain.</span> <span class="skull">☠︎︎</span> <span class="example">My throat was a little sore, and I just knew what was coming. Sure enough, by the next day it hit me full on.</span> <span class="skull">☠︎︎</span> <span class="example">Think of this as a full-on global reset.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">over-the-counter</span> ☜ <span class="esp">medicamentos de venta libre</span><br>
      = Medicine that you do not need prescription for and you can buy at the store.<br>
      <span class="skull">☠︎︎</span> <span class="example">I took syrup regularly, threw in some over-the-counter tablets.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">get up to</span> ☜ <span class="esp">hacer; meterse en</span><br>
      <span class="skull">☠︎︎</span> <span class="example">What did you get up to at the weekend? Anything special?</span> <span class="skull">☠︎︎</span> <span class="example">I wonder what those kids are getting up to in the backyard.</span> <span class="skull">☠︎︎</span> <span class="example">She always gets up to some kind of trouble at school.</span> <span class="skull">☠︎︎</span> <span class="example">What did you guys get up to while I was gone?</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">coming and going</span> ☜ <span class="esp">ir y venir, a ratos, intermitentes</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I have a fever and I've been having chills and sweats coming and going</span> <span class="skull">☠︎︎</span> <span class="example">We always have people coming and going through the house.</span> <span class="skull">☠︎︎</span> <span class="example">You're driving me mad with all this coming and going.</span> <span class="skull">☠︎︎</span> <span class="example">His job involves the coming and going of shipments every day.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">feverish</span> ☜ <span class="esp">como con fiebre, febril</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I share the same practice in taking a hot shower or bath when I'm feverish.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">aterrador, espantoso, horroroso</span><br>
      - <span class="title">terrifying</span> <span class="usage">(most intense)</span><br>
      - <span class="title">frightening</span><br>
      - <span class="title">frightful</span> <span class="usage">(old)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The country is frighteningly close to possessing nuclear weapons.</span> <span class="skull">☠︎︎</span> <span class="example">The mask was so lifelike it was quite frightening.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">rabies</span> /ˈreɪbiz/ ☜ <span class="esp">rabia</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Rabies vaccine.</span> <span class="skull">☠︎︎</span> <span class="example">A wild dog in the area is thought to have rabies.</span> <span class="skull">☠︎︎</span> <span class="example">They vaccinated her against rabies because a squirrel bit her.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">disenchanted</span> /ˌdɪsɛnˈtʃæntɪd/ ☜ <span class="esp">desilusionado, desencantado</span><br>
      <span class="skull">☠︎︎</span> <span class="example">He became more disenchanted with his job every day.</span> <span class="skull">☠︎︎</span> <span class="example">Talking to Joaquin can give the sense that he's grown disenchanted with the legislative process.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">take hold</span> <span class="usage">(formal)</span> ☜ <span class="esp">establecerse, afianzarse</span><br>
      = start to have an effect
      <span class="skull">☠︎︎</span> <span class="example">Once the virus takes hold, the patient will have to hospitalized.</span> <span class="skull">☠︎︎</span> <span class="example">I've reached the point in learning Turkish that it seems like it's really starting to take hold.</span> <span class="skull">☠︎︎</span> <span class="example">Socialism could take hold only when production was at a high level.</span> <span class="skull">☠︎︎</span> <span class="example"></span> <span class="skull">☠︎︎</span> <span class="example">The economic recovery is just beginning to take hold now.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">fairy godmother</span> ☜ <span class="esp">hada madrina</span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">encerrar</span><br>
      - <span class="title">lock up, lock in</span> (under lock and key)<br>
      - <span class="title">lock up</span> <span class="usage">(slang)</span> (in jail)<br>
      - <span class="title">lock in</span> (in a room)<br>
      - <span class="title">hold</span> (a meaning)<br>
      - <span class="title">corner, trap, box in</span> (trapping)<br>
      - <span class="title">lock away, confine</span> (incarcerate)<br>
      <span class="skull">☠︎︎</span> <span class="example">The locked the dog in the house.</span> <span class="skull">☠︎︎</span> <span class="example">I locked myself in my room.</span> <span class="esp">Me encerré en el cuarto.</span> <span class="skull">☠︎︎</span> <span class="example">The trasure chest was locked (=cerrado).</span> <span class="skull">☠︎︎</span> <span class="example">That word holds a deep meaning.</span> <span class="skull">☠︎︎</span> <span class="example">They cornered him against the wall.</span> <span class="skull">☠︎︎</span> <span class="example">Someone parked right behind me and boxed me in.</span> <span class="skull">☠︎︎</span> <span class="example">They locked him away in prison.</span> <span class="skull">☠︎︎</span> <span class="example">They locked her away in a tower, there to await the kiss of a prince.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">hacer una encerrona</span><br>
      - <span class="title">set a trap for s.o.</span><br>
      - <span class="title">gang up on s.o.</span><br>
      - <span class="skull">☠︎︎</span> <span class="example">They deliberately ganged up on him — he was outnumbered two to one.</span> <span class="skull">☠︎︎</span> <span class="example">The whole team ganged up on him during the meeting to force a decision.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">startle</span> ☜ <span class="esp">sobresaltar, asustar</span><br>
      = one step below fright/scare
      <span class="skull">☠︎︎</span> <span class="example">You really startled us, bursting in like that.</span> <span class="esp">Realmente nos sobresaltamos cuando entraste así de repente.</span> <span class="skull">☠︎︎</span> <span class="example">The loud noise of the car engine startled the birds, and the whole flock flew up into the air.</span> <span class="skull">☠︎︎</span> <span class="example">I was startled by a knock at the door.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">steed</span> ☜ <span class="esp">corcel</span><br>`,
      englishImages: [
      'https://media.istockphoto.com/id/1469413445/photo/horse-outdoor-on-pasture.jpg?s=612x612&w=0&k=20&c=3_fyege8FoqIrbd9UZzIpyfnK8okZpchDCnT2Z20zqw=',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">separate the wheat from the chaff</span> ☜ <span class="esp">separar la paja del trigo </span><br>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">straw</span> ☜ <span class="esp">paja</span><br>`,
      englishImages: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Rice_straw.jpg/250px-Rice_straw.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">comparing apples and oranges</span> ☜<br>
      = that's a whole different ballgame.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">rascal</span> ☜ <span class="esp">diablillo; bandido, canalla</span><br>
      = Used humorously/affectionately to describe a child or pet. However, can also be used to describe someone who is dishonest or deceitful in the context of business or politics.<br>
      <span class="skull">☠︎︎</span> <span class="example">That little rascal just stole my cookie!</span> <span class="skull">☠︎︎</span> <span class="example">That politician is a slippery rascal who can't be trusted.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">die out</span> ☜ <span class="esp">extinguirse; desaparecer</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Our traditions and our language will die out as our people become absorbed by the mainstram media.</span> <span class="skull">☠︎︎</span> <span class="example">Because of the failing environment, the animals that live there will die out soon (=go extinct).</span> <span class="skull">☠︎︎</span> <span class="example">Indigenous languages are dying out.</span> <span class="skull">☠︎︎</span> <span class="example">Our passion died out.</span> <span class="skull">☠︎︎</span> <span class="example">Dinosaurs died out a long time ago.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">take a turn for the worse</span> ☜ <span class="esp">ponerse peor</span><br>
      <span class="skull">☠︎︎</span> <span class="example">His condition remained stable for three days, then suddenly he took a turn for the worse.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="esp">hacer sonar la alarma</span><br>
      - <span class="title">set off the alarm</span> <span class="usage">(most common)</span><br>
      - <span class="title">trip the alarm</span> <span class="usage">(by accident or triggering a motion detector)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The smoke set off the alarm.</span> <span class="skull">☠︎︎</span> <span class="example">When I opened the side door without typing in the code, I tripped the alarm and the whole neighborhood heard the siren.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `I need to know if we're going to <u>hit/reach/meet</u> the goal. <span class="or">or</span> I need to know if <u>we're on track</u> to hit..."`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `verbs for "bell":<br>
      - <span class="title">ring the bell</span> <span class="usage">(most common)</span><br>
      - <span class="title">press the buzzer</span> (if there's a buzzer)<br>
      - <span class="title">sound the bell</span> <span class="usage">(formal)</span><br>
      - <span class="title">strike the bell</span> (with an object)<br>
      <span class="skull">☠︎︎</span> <span class="example">She pressed the button and rang the bell.</span> <span class="skull">☠︎︎</span> <span class="example">The church bells tolled at noon.</span> <span class="skull">☠︎︎</span> <span class="example">Just ring the bell when you arrive.</span> <span class="skull">☠︎︎</span> <span class="example">He struck the bell with a mallet (=<span class="esp">mazo</span>).</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `сдать <span class="esp">entregar; pasar (una prueba, examen, curso)</span><br>
      <span class="star">☆</span> Сдать тетради, когда учитель их собирает. <span class="star">☦</span> И затем сдать ещё экзамен. <span class="esp">Y luego pasar otro examen.</span> <span class="star">☆</span> Им пришлось сдать оружие перед началом мирных переговоров. <span class="esp">Tuvieron que entregar sus armas antes de entrar en las negociaciones de paz.</span> <span class="star">☆</span> Сдать город без боя. <span class="esp">Entregar/Rendir la ciudad sin (dar) combate.</span> <span class="star">☦</span> Это заставило её сдать не прав<span class="stress">а</span>. <span class="esp">Eso la llevó a hacer el examen de conducción.</span> <span class="star">☆</span> Сдать нарушителя полиции. <span class="esp">Entregar el infractor a la policía.</span> <span class="star">☦</span> Для определения патологии нужно сдать ан<span class="stress">а</span>лизы. <span class="esp">Para determinar la patología, tiene que hacerse exámenes.</span>`,
      inflection: `<span class="aspect">несов:</span> сдав<span class="stress">а</span>ть <span class="aspect">сов:</span> сдать`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `н<span class="stress">а</span>хер (груб.) <span class="esp">para qué mierda/hijueputas...?</span> (why?)<span class="esp">; como un hijueputa (affirmative sentence), ni qué hijueputas (negative sentence)</span> (completely)<span class="esp">; a la mierda</span> (far away)<br>
      The rude way to say нафиг. A stronger one is нахуй.<br>
      <span class="star">☆</span> Нахер надо? <span class="esp">Y eso para qué mierdas (es necesario/hay que hacerlo)?</span> <span class="star">☦</span> Нахер оно вообще всё надо? <span class="esp">Para qué mierda todo eso?</span> <span class="star">☆</span> Пошёл нахер. <span class="esp">Váyase a la mierda.</span> <span class="star">☦</span> Нахер мне (это делать)? <span class="esp">Yo eso para qué hijueputas (voy/necesito hacerlo)?</span> <span class="star">☆</span> Мне это нахер не нужно. <span class="esp">No necesito eso ni qué hijueputas.</span> <span class="star">☦</span> Иди нахер. <span class="esp">Váyase a la mierda.</span> <span class="star">☆</span> Нахер тебе русский? <span class="esp">Usted para qué hijueputas estudia ruso / necesita el ruso?</span><br><br>
      <span class="sickle">☭</span> хуй > хер > хрен > фиг`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `Такой себе опыт. <span class="esp">Una experiencia ahí, regular / nada del otro mundo.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `пощ<span class="stress-y">у</span>пать <span class="esp">palpar, sentir, tocar (para examinar)</span><br>
      <span class="star">☆</span> Врач пощупал его живот. <span class="star">☦</span> Какое красивое платье, а можно пощупать? ...О да, на <span class="stress">о</span>щупь тоже приятное. <span class="esp">Qué vestido más bonito. Puedo tocar? ...Uy sí, también es agradable al tacto.</span> <span class="star">☆</span> Перед процедурой она остановилась, чтобы пощупать пульс у пациента. <span class="esp">Antes del procedimiento, ella se detuvo para tomarle el pulso al paciente.</span> <span class="star">☦</span> Пощупай лоб, кажется, у него температура. <span class="esp">Tóquele la frente, parece que tiene fiebre.</span> <span class="star">☆</span> Я люблю пощупать перед покупкой. <span class="esp">Me gusta tocar antes de comprar.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> пощупать`,
    },
    {
      chinese: `我知道了<br>
      wǒ zhīdào le<br>
      <span class="esp">Ahh, ya sé/entendí.</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `Ways to say "understand"<br><br>
      明白 <span class="pinyin">míngbai</span> (common)<br>
      As a response to instructions, explanations, or a reminder. It implies knowing in detail or understanding the logic or meaning.<br>
      <span class="circle-word">囍</span> —明天记得带身份证 —明白 <span class="pinyin">—míngtiān jìde dài shēnfènzhèng —míngbai </span> <span class="esp">—Acuérdese mañana de traer su ID. —Sí / Listo.</span> <span class="circle-word">囍</span> 哦, 明白了, 原来是这样 <span class="pinyin">ò, míngbai le, yuánlái shì zhèyàng</span> <span class="esp">A, ya entendí, entonces es así / entonces así es como va / como debe ir.</span> <span class="circle-word">囍</span> 听你这么一解释, 我就明白了 <span class="pinyin">tīng nǐ zhème yī jiěshì, wǒ jiù míngbai le</span> <span class="esp">Escuchando así como lo explica usted, ya entiendo.</span> <span class="circle-word">囍</span> 明白了(没有)? <span class="esp">Sí entendió?</span> <span class="circle-word">囍</span> 你明白我的意思吗? <span class="pinyin">nǐ míngbai de yìsī ma?</span> <span class="esp">Sí entiende lo que digo/quiero decir?</span> <span class="unpack">⟨WHERE</span> 意思 meaning<span class="unpack">⟩</span><br><br>
      了解 <span class="pinyin">liǎojiě</span> (very common)<br>
      Be familiar with something or knowing it quite well. Knowing someone's character/personality. Investigating, look into, ask about, find out (=<span class="esp">conocer</span>).<br>
      <span class="circle-word">囍</span> 了解情况 <span class="pinyin">liǎojiě qíngkuàng</span> <span class="esp">Entender la situación.</span> <span class="circle-word">囍</span> 了解真相 <span class="pinyin">liǎojiě zhēnxiàng</span> <span class="esp">Conocer la verdad.</span> <span class="circle-word">囍</span> 你了解一下他为什么迟到 <span class="pinyin">nǐ liǎojiě yīxià tā wèishénme chídào</span> <span class="esp">Mire/Pregunte por qué llegó tarde.</span> <span class="unpack">⟨WHERE</span> 一下 after a verb softens the tone "give it a go"<span class="unpack">⟩</span> <span class="circle-word">囍</span> 她是我最好的朋友, 我很了解他 <span class="esp">Él es mi mejor amigo, yo lo conozco bien.</span><br><br>
      懂 <span class="pinyin">dǒng</span><br>
      Expresses ability or inability to understand. Having knowledge or skill at a subject<br>
      <span class="circle-word">囍</span> 我懂英语 / 音乐 / 计算机 <span class="pinyin">wǒ dǒng yīngyǔ / yīnyuè / jìsuànjī</span> <span class="esp">Sé inglés / de música / de computadores.</span> <span class="circle-word">囍</span> 我没懂 <span class="esp">No entiendo/entendí (lo que dijiste).</span> <span class="circle-word">囍</span> 我没看懂这部电影 <span class="pinyin">wǒ méi kàndǒng zhèbù diànyǐng</span> <span class="esp">No entendí/entiendo esa película.</span> <span class="unpack">⟨WHERE</span> 看懂 emphasizes visual understanding<span class="unpack">⟩</span> <span class="circle-word">囍</span> 我不懂 <span class="esp">No entiendo/conozco nada de eso.</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">water tower</span> ☜ <span class="esp">torre de agua</span><br>`,
      englishImages: [
      'https://upload.wikimedia.org/wikipedia/commons/4/4c/Water_Tower_Tuckerman_AR.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">raider</span> ☜ <span class="esp">saqueador</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The raiders escaped with cash and jewelry.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">raid</span> ☜ <span class="esp">asaltar, saquear, hacer una redada (v.); redada, asalto, incursión (n.); acabar con la nevera (colloquial)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The criminal compound was raided by the police</span> <span class="esp">Las instalaciones crimiales fueron...</span> <span class="skull">☠︎︎</span> <span class="example">There was a raid at the party by the police last night.</span> <span class="skull">☠︎︎</span> <span class="example">I'm hungry, so I'll raid the refrigerator.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">acorn</span> /ˈeɪkɔrn/ ☜ <span class="esp">bellota</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Squirrels often bury acorns to save them for later.</span>`,
      englishImages: [
      'https://images.stockcake.com/public/e/2/e/e2e4751d-f86c-4da1-8ef9-c1db09ffb3bb_large/autumn-acorn-cluster-stockcake.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">put sth in jeopardy</span> ☜ <span class="esp">poner en peligro/riesgo</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Put the town's safety in jeopardy.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">coleslaw</span> ☜ <span class="esp">ensalada de repollo</span><br>`,
      englishImages: [
      'https://cdn.loveandlemons.com/wp-content/uploads/2026/03/coleslaw.jpg',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">beetroot</span> ☜ <span class="esp">remolacha</span><br>`,
      englishImages: [
      'https://dunstersfarm.com/wp-content/uploads/2026/01/Beetroot.png',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">half to death</span> ☜ <span class="esp">casi lo mata</span><br>
      <span class="skull">☠︎︎</span> <span class="example">You scared me half to death when you sneaked up behind me.</span> <span class="skull">☠︎︎</span> <span class="example">He was beaten half to death during the fight.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">chuckle</span> ☜ <span class="usage">(slightly old-fashioned)</span> <span class="esp">risita; reírse</span><br>
      = A chuckle is quieter, lower, inwardly, and more closed (hmm-hmm). A giggle is typically higher-pitched, lighter, and sillier (hee-hee). Someone may say "a light laughter" instead of chuckle.<br>
      <span class="skull">☠︎︎</span> <span class="example">I chuckled when I remembered the joke my friend told me.</span> <span class="skull">☠︎︎</span> <span class="example">He gave a quiet chuckle after reading the message.</span> <span class="skull">☠︎︎</span> <span class="example">I chuckled at the amazement on her face.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `предост<span class="stress">а</span>вить <span class="esp">proporcionar, dar, brindar, ofrecer, facilitar</span><br>
      = Official way to say "give/provide".<br>
      <span class="star">☆</span> Гражданам следует предоставить возможность выражать свои мнения. <span class="esp">Los ciudadanos deben también tener la posibilidad (=permitir la oportunidad a ellos) de hacerse escuchar.</span> <span class="star">☦</span> Предоставить информацию. <span class="esp">Proporcionar/Facilitar/Suministrar información.</span> <span class="star">☆</span> Можете ли вы предоставить мне свои документы? <span class="esp">Me permite sus documentos?</span>`,
      inflection: `<span class="aspect">несов:</span> предоставл<span class="stress">я</span>ть <span class="aspect">сов:</span> предост<span class="stress">а</span>вить`,
      russianLinks: [
      { char: 'предоставить', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%B5%D0%B4%D0%BE%D1%81%D1%82%D0%B0%D0%B2%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `предст<span class="stress">а</span>вить <span class="esp">imaginar; presentar</span><br>
      <span class="star">☆</span> Представить доказ<span class="stress">а</span>тельства. <span class="esp">Presentar/Aportar pruebas.</span> <span class="star">☦</span> Все отдели должны были представить предложения по сокращ<span class="stress">е</span>нию расх<span class="stress">о</span>дов. <span class="esp">Todos los departamentos tuvieron que presentar propuestas para reducir costos.</span> <span class="star">☆</span> Я хотела бы представить вам свою сестру. <span class="esp">Quería presentarle a mi hermana.</span> <span class="star">☦</span> Представьте что-то приятное. <span class="esp">Imaginen algo lindo/bello.</span>`,
      inflection: `<span class="aspect">несов:</span> представл<span class="stress">я</span>ть <span class="aspect">сов:</span> предст<span class="stress">а</span>вить`,
      russianLinks: [
      { char: 'представить', url: 'https://ru.wiktionary.org/wiki/%D0%BF%D1%80%D0%B5%D0%B4%D1%81%D1%82%D0%B0%D0%B2%D0%B8%D1%82%D1%8C' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `представл<span class="stress">е</span>ние <span class="esp">presentación</span><br>
      <span class="star">☆</span> Он чувствовал гордость во время представлнеия своего изобрет<span class="stress">е</span>ния на выставке. <span class="esp">Se sintió orgulloso durante la presentación de su invento en la exposición.</span> <span class="star">☦</span> Представление результатов. <span class="esp">Presentación de resultados.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `неспрост<span class="stress">а</span> (conversational) <span class="esp">es por algo, no es casualidad, por algúna razón, no en vano</span><br>
      <span class="star">☆</span> Он пришёл сюда неспроста. <span class="esp">Si vino acá, es por algo.</span> <span class="star">☦</span> Неспроста они встретились 5 лет назад. <span class="esp">No es casualidad que se conocieran hace 5 años.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `знамен<span class="stress">и</span>тый <span class="esp">famoso, célebre, renombrado</span><br>
      <span class="star">☆</span> Его заменитый выход на сцену. <span class="esp">Su famosa/célebre aparición en el escenario.</span> <span class="star">☦</span> Это знаменитый человек. <span class="esp">Es una persona famosa.</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `ос<span class="stress">а</span>док <span class="esp">sedimento; un mal sabor de boca (luego de una situación, conversación, etc.)</span><br>
      <span class="star">☆</span> Остался неприятный осадок (от разговора). <span class="esp"> Dejó un mal sabor de boca (después de la conversación).</span>`,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">memorial</span> ☜ <span class="esp">conmemorativo; monumento</span><br>
      = more commonly used to honor someone's death, or an event that honors death.<br>
      <span class="skull">☠︎︎</span> <span class="example">We held a memorial for people killed in the war.</span> <span class="esp">Celebramos un acto conmemorativo por las personas muertas en la guerra.</span> <span class="skull">☠︎︎</span> <span class="example">A memorial will be erected to commemorate the victims.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">commemorative</span> /kəˈmɛmərətɪv/ ☜ <span class="esp">conmemorativo</span><br>
      <span class="skull">☠︎︎</span> <span class="example">We held a party to commemorate their wedding anniversary.</span> <span class="skull">☠︎︎</span> <span class="example">Commemorative plates.</span> <span class="skull">☠︎︎</span> <span class="example">The plaque is commemorative of the men and women who dedicated their lives to the country.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">eat off</span> ☜ <span class="esp">comer de (una superficie)</span><br>
      = remove something off of something else by eating it.<br>
      <span class="skull">☠︎︎</span> <span class="example">Never eat off a knife.</span> <span class="skull">☠︎︎</span> <span class="example">The monkey ate off the tourist's plate.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">stork</span> ☜ <span class="esp">cigüeña</span><br>
      <span class="skull">☠︎︎</span> <span class="example">What's behind the myth that storks deliver babies?</span>`,
      englishImages: [
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Ringed_white_stork.jpg/960px-Ringed_white_stork.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">spinning top</span> ☜ <span class="esp">trompo</span><br>`,
      englishImages: [
      'https://img.magnific.com/free-photo/colorful-trompo-brown-surface_181624-53506.jpg?semt=ais_hybrid&w=740&q=80',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">bumper sticker</span> ☜ <span class="esp">calcomanía</span><br>
      <span class="skull">☠︎︎</span> <span class="example">There's a bumper sticker. I knew it was only a matter of time. Billboards I could live with. Posters I could even live with. But a bumper sticker. It's... it's like <u>glued on</u> forever.</span>`,
      englishImages: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoNY40Ywev4d6oqdbRydG-7cjTKi3W6N9sy-HLXKI8dgT6MIjBv9ztJHA&s=10',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">yell into</span> ☜ <span class="esp">gritar</span><br>
      = to shout or cry out loudly toward an enclosed space, opening, or device.<br>
      <span class="skull">☠︎︎</span> <span class="example">She yelled into the cave to see if there was an echo /ˈɛkoʊ/.</span> <span class="skull">☠︎︎</span> <span class="example">He yelled into the phone because the connection was bad.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">scream/shout into the void <span class="or">or</span> <span class="title">waste breath</span> </span> ☜ <span class="esp">gastar saliva; perder tiempo</span><br>
      NOTE: "wasting breath" refers more to when something is said without an impact or response.<br>
      <span class="skull">☠︎︎</span> <span class="example">I've been trying to raise awareness about climate change, but it feels like I'm just shouting into the void.</span> <span class="skull">☠︎︎</span> <span class="example">Writing here feels like screaming into the void. No one's gonna read it.</span> <span class="skull">☠︎︎</span> <span class="example">Or am I just wasting breath?</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">thrown around (a lot)</span> ☜ <span class="esp">usarse mucho</span><br>
      <span class="skull">☠︎︎</span> <span class="example">When do we use "locked in"? I hear it thrown around a lot.</span> <span class="skull">☠︎︎</span> <span class="example">Yeah "of all time" gets thrown around a lot but this genuinely is one of the worst calls. A red card was the only way he could have fucked up more.</span> <span class="skull">☠︎︎</span> <span class="example">That words gets thrown around a lot.</span> <span class="skull">☠︎︎</span> <span class="example">He just <u>throws that word around a lot</u>, doesn't he?</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">lay low</span> ☜ <span class="esp">mantener un perfil bajo, pasar desapercibido, evitar ser visto</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Well, remember how I told you it would be better for you to lay low, don't <u>call attention to yourself</u>? Right?</span> <span class="skull">☠︎︎</span> <span class="example">My wife is furious with me. I'm laying low and staying out of the house for a while.</span> <span class="skull">☠︎︎</span> <span class="example">After embarrassing himself at the party, he has been laying low and hoping people will forget about what he did.</span> <span class="skull">☠︎︎</span> <span class="example">The boss is in a bad mood. We'd better lay low today.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">take attendance</span> <span class="or">or</span> <span class="title">take/do a roll call</span> <span class="or">or</span> <span class="title">call the roll <span class="usage">(less common)</span> </span> ☜ <span class="esp">llamar a lista</span><br>
      NOTE: in British English, they would "to take the register" or "to register".<br>
      <span class="skull">☠︎︎</span> <span class="example">During this morning's roll call, only 9 of 14 were present.</span> <span class="skull">☠︎︎</span> <span class="example">Let's take roll before we start class.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">run-in</span> <span class="usage">(informal/neutral)</span> ☜ <span class="esp">altercado, roce, encontronazo; recta final (UK, of a competition)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">He had a run-in with the traffic police on his way to work.</span> <span class="skull">☠︎︎</span> <span class="example">I had a run-in with the boss yesterday.</span> <span class="skull">☠︎︎</span> <span class="example">The team has a difficult run-in to the championship.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `casket vs. coffin<br>
      The main difference between a casket and a coffin comes down to shape and regional use: a casket is rectangular with a hinged (often split) lid, while a coffin tapers narrower at the head and feet (usually six- or eight-sided) to match the human body.`,
      englishImages: [
      'https://www.havencasket.com/wp-content/uploads/2026/04/Casket-vs-Coffin.webp',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">wake</span> ☜ <span class="esp">velatorio, velorio</span><br>
      <span class="skull">☠︎︎</span> <span class="example">They are having a wake for their grandfather at the funeral home.</span>`,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">have a say in something</span> ☜ <span class="esp">tener voz y voto</span><br>
      <span class="skull">☠︎︎</span> <span class="example">The employees had little say in the restructuring of the company.</span> <span class="skull">☠︎︎</span> <span class="example">Let's all have a say in where we eat tonight.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">slip out</span> ☜ <span class="esp">retirarse/escapar discretamente; escapársele a uno algo (por accidente)</span><br>
      <span class="skull">☠︎︎</span> <span class="example">She slipped out of the meeting to take a call.</span> <span class="skull">☠︎︎</span> <span class="example">She slipped out about the surprise birthday party for my sister.</span> <span class="skull">☠︎︎</span> <span class="example">I didn't mean to tell anyone you were getting married - it just slipped out.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `And you have been <u>hurting inside</u> ever since, right? It's hurt. It stung. OK?`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">molt</span> <span class="usage">(technical)</span> <span class="or">or</span> <span class="title">shed</span> <span class="usage">(common)</span> ☜ <span class="esp">mudar de piel/plumaje</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Crabs molt their shells.</span> <span class="esp">Los cangrejos mudan de caparazón.</span> <span class="skull">☠︎︎</span> <span class="example">Snakes molt their skin.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">taunt</span> ☜ <span class="esp">provocar, burlarse de</span><br>
      = It's not only to laugh about someone, it involves doing it probably with a gesture in order to anger, hurt, or provoke someone.<br>
      <span class="skull">☠︎︎</span> <span class="example">He was taunting the dog through the fence.</span> <span class="esp">Estaba provocando al perro a través de la cerca.</span> <span class="skull">☠︎︎</span> <span class="example">They began taunting her about her weight.</span> <span class="skull">☠︎︎</span> <span class="example">Angered by his classmates' taunting, Jake suddenly threw a book across the room.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">gloat</span> ☜ <span class="esp">regodearse, jactarse, vanagloriarse</span><br>
      = to brag, often in a mean or rude way. Especially when you take satisfaction in another's failure.<br>
      <span class="skull">☠︎︎</span> <span class="example">Miller was gloating over his victory against Lawson.</span> <span class="skull">☠︎︎</span> <span class="example">I don't mean to gloat, but I always win first place.</span> <span class="skull">☠︎︎</span> <span class="example">If he wins the match, he'll gloat about/over it for weeks.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">rub one's nose in something</span> ☜ <span class="esp">restregar en la cara a alguien</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Yes I won! I'm going to rub your nose in it.</span> <span class="skull">☠︎︎</span> <span class="example">She got the promotion and keeps rubbing everyone's noses in it.</span> <span class="skull">☠︎︎</span> <span class="example">Susan failed her exam, so just to rub her nose in it, I put my certificate up on the wall.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">grueling</span> <span class="usage">(used relatively often)</span> ☜ <span class="esp">agotador</span><br>
      <span class="skull">☠︎︎</span> <span class="example">Studying for hours every day made finals a grueling experience.</span> <span class="skull">☠︎︎</span> <span class="example">A grueling task.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">timeline</span> ☜ <span class="esp">cronograma</span><br>
      <span class="skull">☠︎︎</span> <span class="example">There was a timeline of school activities for the quarter on the wall in the teacher's room.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">roster</span> /ˈrɑːstər/ ☜ <span class="esp">lista</span><br>
      = The list of players that will be in the game: who will play which position, the batting order (for baseball) etc.<br>
      <span class="skull">☠︎︎</span> <span class="example">I don’t see my name on the roster. I guess I didn’t <u>make the team</u>.</span> <span class="esp">No veo mi nombre en la lista. Como que no me seleccionaron para el equipo.</span> <span class="skull">☠︎︎</span> <span class="example">There are 25 people on the roster.</span> <span class="skull">☠︎︎</span> <span class="example">My son plays baseball. He is on the roster.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">midterm (exam)</span> ☜ <span class="esp">(examen) parcial</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I'm in trouble with the midterm exam.</span> <span class="skull">☠︎︎</span> <span class="example">I bombed my history midterm.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">pull out</span> ☜ <span class="esp">sacar; salir</span><br>
      = To leave or retreat/back out.<br>
      <span class="skull">☠︎︎</span> <span class="example">I had to pull out of the race because of an injury.</span> <span class="skull">☠︎︎</span> <span class="example">Troops pulled out of the area.</span><br><br>
      = To remove or extract<br>
      <span class="skull">☠︎︎</span> <span class="example">The dentist pulled out the infected tooth.</span><br><br>
      = To move off a parking space<br>
      <span class="skull">☠︎︎</span> <span class="example">Remember to check your mirror and signal before you pull out.</span><br><br>
      = For a guy to take his privates out of a girl during intercourse to prevent pregnancy.`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">hard pass</span> ☜ <span class="esp">deje así más bien / no quiero / ni loco</span><br>
      = to firmly refuse, indicating that you are certain you don't want to do something and won't change your mind.<br><br>
      - sth is a hard pass (for you)<br>
      - take a hard pass (on sth)<br>
      - give sth/s.o. a hard pass<br><br>
      <span class="skull">☠︎︎</span> <span class="example">I asked her out for dinner last night, but she gave me a hard pass.</span> <span class="skull">☠︎︎</span> <span class="example">—Wanna come with me to this lecture? —Hard pass.</span> <span class="skull">☠︎︎</span> <span class="example">If my ex is going to be at this party, then I'll take a hard pass.</span> <span class="skull">☠︎︎</span> <span class="example">I'm allergic to seafood, so any sushi is a hard pass for me.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">arcade venue</span> ☜ <span class="esp">salón recreativo</span><br>`,
      englishImages: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgTwpjS1MJg_Z6QYtVEdzTFQtRMwcZx50Vqj6Zoid9FpOZC_1ROROy6RJn&s=10',
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">have a quarrel, have a falling out with s.o.</span> ☜ <span class="esp">tener un disgusto con alguien</span><br>
      <span class="skull">☠︎︎</span> <span class="example">I had a falling out/quarrel with my brother over something silly.</span> <span class="skull">☠︎︎</span> <span class="example">They didn't speak for weeks after the quarrel.</span> <span class="esp">Se pasaron semanas sin hablarse después del disgusto.</span><br><br>
      <span class="baal">𖤐︎</span> "Disgusto" used as a feeling, use "upset / shock / have a bad time"<br>
      <span class="skull">☠︎︎</span> <span class="example">I was really upset when I found out.</span> <span class="esp">Me llevé un buen disgusto cuando me enteré.</span> <span class="skull">☠︎︎</span> <span class="example">What a shock the poor thing got!</span> <span class="esp">Qué disgusto se llevó la pobre!</span> <span class="skull">☠︎︎</span> <span class="example">We had a terrible time with the accident.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: `<span class="title">smooth things over, iron out differences, mend fences</span> ☜ <span class="esp">limar asperezas</span><br>
      <span class="skull">☠︎︎</span> <span class="example">She tried to smooth things over with a kind remark.</span> <span class="esp">Intentó limar asperezas con un comentario agradable.</span> <span class="skull">☠︎︎</span> <span class="example">After the falling out, she wanted to mend fences with her former partner.</span> <span class="esp">Tras el disgusto, quiso limar asperezas con su antigua socia.</span> <span class="skull">☠︎︎</span> <span class="example">The candidate traveled north to mend fences with voters.</span> <span class="esp">El candidato viajó al norte para limar asperezas con los votantes.</span>`,
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: ``,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: `уд<span class="stress">е</span>лывать (разг. / сленг) <span class="esp">ganarle a alguien, barrer a alguien, humillar; hacer mierda algo (dañar, embarrar)</span><br>
      Apparently, in the latter sense, it's largely used with clothes.<br>
      <span class="star">☆</span> Эта девочка уделывает меня по всем пунктам. <span class="esp">Esa pelada me está ganando en todo.</span> <span class="star">☦</span> Ты меня уделываешь по силе / по росту / в Фифу. <span class="esp">Ud. me gana en fuerza/estatura/el FIFA.</span> <span class="star">☆</span> Где ты так рубашку уделал? <span class="esp">Cómo fue que ud. se ensució la camisa así de feo?</span>`,
      inflection: `<span class="aspect">несов:</span> уд<span class="stress">е</span>лывать <span class="aspect">сов:</span> уд<span class="stress">е</span>лать`,
      russianLinks: [
      { char: 'уделывать', url: 'https://ru.wiktionary.org/wiki/%D1%83%D0%B4%D0%B5%D0%BB%D1%8B%D0%B2%D0%B0%D1%82%D1%8C' },
      ],
    },
    {
      chinese: `也不<br>
      <span class="esp">tampoco</span><br><br>
      <span class="circle-word">囍</span> 我妈妈他也不明白 <span class="pinyin">wǒ māmā tā yěbù míngbai</span> <span class="esp">Mi mamá—ella tampoco entiende.</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
    {
      chinese: `那么多 (colloquial)<br>
      <span class="esp">tantos, tanto, un montón</span><br><br>
      <span class="circle-word">囍</span> 有那么多人 <span class="esp">Hay un montón de gente.</span> <span class="circle-word">囍</span> 今天作业那么多, 我写不完了 <span class="pinyin">jīntiān zuòyè nàmeduō, wǒ xiě bù wán le/span> <span class="esp">Hoy tengo un montón de tarea — no voy a alcanzar a terminarla.</span> <span class="circle-word">囍</span> 那么多钱? <span class="or">or</span> 那么多钱! <span class="pinyin">nàmeduō qián</span> <span class="esp">Tanta plata? / Qué montón de plata!</span> <span class="circle-word">囍</span> 他怎么知道那么多? <span class="esp">Cómo es que sabe tanto?</span>`,
      handwritten: ``,
      traditional: ``,
      strokeOrderImages: [
      'h',
      'h'
      ],
      links: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      english: ``,
      englishImages: [
      'h',
      'h'
      ],
      englishLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
      russian: ``,
      inflection: `<span class="aspect">несов:</span> X <span class="aspect">сов:</span> X`,
      russianImages: [
      'h',
      'h'
      ],
      russianLinks: [
      { char: ' ', url: 'h' },
      { char: ' ', url: 'h' },
      ],
    },
  ];

  // 满 ---------- state френия ----------
  let cards = [];
  let currentIndex = 0;
  let searchMode = false;
  let searchResults = [];
  let searchResultsIndex = 0;

  // DOM refs
  const viewport = document.getElementById('cardViewport');
  const counterDisplay = document.getElementById('counterDisplay');
  const shuffleBtn = document.getElementById('shuffleBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchArea = document.getElementById('searchArea');
  const searchInput = document.getElementById('searchInput');
  const searchResultsBox = document.getElementById('searchResultsBox');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const backFromSearchBtn = document.getElementById('backFromSearchBtn');
  const langToggleBtn = document.getElementById('langToggleBtn');

  // ---------- Language Toggle ----------
  let currentLangMode = 'all'; // 'all', 'zh', 'en', 'ru'

  function updateLangToggle() {
    const labels = {
      'all': '🌐 All',
      'zh': '🏯 中文',
      'en': '🗽 English',
      'ru': '🪆 Русский'
    };
  
    // Make sure the button exists
    if (langToggleBtn) {
      langToggleBtn.textContent = labels[currentLangMode] || '🌐 All';
    } else {
      console.warn('Language toggle button not found');
    }
  }

  function toggleLanguageMode() {
    const modes = ['all', 'zh', 'en', 'ru'];
    const currentModeIndex = modes.indexOf(currentLangMode);
    const nextIndex = (currentModeIndex + 1) % modes.length;
    currentLangMode = modes[nextIndex];
  
    // Update the button text
    updateLangToggle();
  
    // Find the next valid card for the selected language
    findNextValidCard(currentIndex);
  }

  function hasLanguageContent(note, mode) {
    if (!note) return false;
    if (mode === 'all') return true;
    if (mode === 'zh') return note.chinese && note.chinese.trim() !== '';
    if (mode === 'en') return note.english && note.english.trim() !== '';
    if (mode === 'ru') return note.russian && note.russian.trim() !== '';
    return false;
  }

  function findNextValidCard(startIndex) {
    if (cards.length === 0) return;
  
    let index = startIndex;
    let attempts = 0;
  
    // If in 'all' mode, just use the current index
    if (currentLangMode === 'all') {
      currentIndex = index;
      updateView();
      return;
    }
  
    // Find the next card that has content in the selected language
    while (attempts < cards.length) {
      const note = cards[index];
      if (hasLanguageContent(note, currentLangMode)) {
        currentIndex = index;
        updateView();
        return;
      }
      index = (index + 1) % cards.length;
      attempts++;
    }
  
    // If no card has content in the selected language, show a message
    currentIndex = 0;
    renderEmptyState(currentLangMode);
  }

  function renderEmptyState(mode) {
    const langNames = {
      'zh': '中文',
      'en': 'English',
      'ru': 'Русский'
    };
    viewport.innerHTML = `
      <div style="color:#9bb0cc; text-align:center; padding:40px 10px; width:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%;">
        <span style="font-size: 48px; margin-bottom: 16px;">📭</span>
        <span style="font-size: 18px; margin-bottom: 8px;">No cards with ${langNames[mode] || mode} content</span>
        <span style="font-size: 14px; opacity: 0.6;">Add some content or switch to another language</span>
      </div>
    `;
    counterDisplay.textContent = '0 / 0';
    backFromSearchBtn.style.display = 'none';
  }

  function applyLanguageMode(mode) {
    const zhBlock = document.querySelector('.block-zh');
    const enBlock = document.querySelector('.block-en');
    const ruBlock = document.querySelector('.block-ru');
  
    if (!zhBlock || !enBlock || !ruBlock) return;
  
    // Show all first
    zhBlock.classList.remove('hidden');
    enBlock.classList.remove('hidden');
    ruBlock.classList.remove('hidden');
  
    if (mode === 'all') {
      return;
    }
  
    //  For single language modes, hide other blocks
    if (mode === 'zh') {
      enBlock.classList.add('hidden');
      ruBlock.classList.add('hidden');
    } else if (mode === 'en') {
      zhBlock.classList.add('hidden');
      ruBlock.classList.add('hidden');
    } else if (mode === 'ru') {
      zhBlock.classList.add('hidden');
      enBlock.classList.add('hidden');
    }
  }

  // ---------- helpers ----------
  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // New function to format Russian text with collapsible content
  function formatRussianText(text, inflection, russianLinks) {
  if (!text) return '';
  
  const lines = text.split('\n');
  if (lines.length === 0) return text;
  
  const firstLine = lines[0];
  const restOfText = lines.slice(1).join('\n');
  
  let html = `<div class="collapsible-trigger" onclick="toggleCollapsible(this)">${firstLine}</div>`;
  
  html += `<div class="collapsible-content">`;

  if (inflection && inflection.trim()) {
    const handLines = inflection.split('\n');
    html += `<div class="inflection-text">${handLines.join('<br>')}</div>`;
  }
  
  if (russianLinks && Array.isArray(russianLinks) && russianLinks.length > 0) {
    html += `<div class="links-container-en-ru">`;
    russianLinks.forEach((link) => {
      html += `
        <span class="link-item">
          <a href="${link.url}" target="_blank" class="char-link">${link.char}</a>
        </span>
      `;
    });
    html += `</div>`;
  }
  
  html += `</div>`;
  
  if (restOfText) {
    html += `<br>${restOfText}`;
  }
  
  return html;
}

  function formatRussianImages(russianImages) {
    if (!russianImages || !Array.isArray(russianImages) || russianImages.length === 0) return '';
  
    let html = `<div class="stroke-order-container">`;
    russianImages.forEach((imgUrl, index) => {
      html += `
        <div class="russian-image-item">
          <img src="${imgUrl}" alt="Russian image ${index + 1}" loading="lazy" onerror="this.style.display='none'">
        </div>
      `;
    });
    html += `</div>`;
    return html;
  }

  // New function to format English text with images and links (non-collapsible)
  function formatEnglishText(text, englishImages, englishLinks) {
    if (!text) return '';
    
    let html = text;
    
    // Add English images (non-collapsible)
    if (englishImages && Array.isArray(englishImages) && englishImages.length > 0) {
      html += `<div class="stroke-order-container">`;
      englishImages.forEach((imgUrl, index) => {
        html += `
          <div class="english-image-item">
            <img src="${imgUrl}" alt="English image ${index + 1}" loading="lazy" onerror="this.style.display='none'">
          </div>
        `;
      });
      html += `</div>`;
    }
    
    // Add English links (non-collapsible)
    if (englishLinks && Array.isArray(englishLinks) && englishLinks.length > 0) {
      html += `<div class="english-links-container">`;
      englishLinks.forEach((link) => {
        html += `
          <span class="link-item">
            <a href="${link.url}" target="_blank" class="char-link">${link.char}</a>
          </span>
        `;
      });
      html += `</div>`;
    }
    
    return html;
  }

  function renderCard(note) {
    // Function to format Chinese text with collapsible Traditional section
    function formatChineseText(text, traditional, handwritten, strokeImages, links) {
      // Split the text by lines
      const lines = text.split('\n');
      if (lines.length === 0) return text;
  
      // First line is the trigger
      const firstLine = lines[0];
      const restOfText = lines.slice(1).join('\n');
  
      // Build the HTML with collapsible content
      let html = `<div class="collapsible-trigger" onclick="toggleCollapsible(this)">${firstLine}</div>`;
  
      // Add the collapsible content
      html += `<div class="collapsible-content">`;
  
      // Handwritten version (NEW - appears first)
      if (handwritten && handwritten.trim()) {
        const handLines = handwritten.split('\n');
        html += `<div class="handwritten-text">${handLines.join('<br>')}</div>`;
      }
  
      // Traditional characters (appears second) (Chinese)
      if (traditional && traditional.trim()) {
        const tradLines = traditional.split('\n');
        html += `<div class="traditional-text">${tradLines.join('<br>')}</div>`;
      }
  
      // Multiple stroke order images (Chinese)
     if (strokeImages && Array.isArray(strokeImages) && strokeImages.length > 0) {
        html += `<div class="stroke-order-container">`;
        strokeImages.forEach((imgUrl, index) => {
          html += `
            <div class="stroke-order-item">
              <img src="${imgUrl}" alt="Stroke order ${index + 1}" loading="lazy" onerror="this.style.display='none'">
            </div>
          `;
        });
        html += `</div>`;
      }
  
      // 🔗 LINKS SECTION (Chinese)
      if (links && Array.isArray(links) && links.length > 0) {
        html += `<div class="links-container">`;
        links.forEach((link) => {
          html += `
            <span class="link-item">
            <a href="${link.url}" target="_blank" class="char-link">${link.char}</a>
            </span>
          `;
        });
        html += `</div>`;
      }
  
      html += `</div>`;
  
      // Add the rest of the text after the collapsible section
      if (restOfText) {
        html += `<br>${restOfText}`;
      }
  
      return html;
    }

    // Format the Chinese text with collapsible section
    const chineseHtml = formatChineseText(
      note.chinese, 
      note.traditional,
      note.handwritten || '',
      note.strokeOrderImages || [],
      note.links || []
    );

    // Format the Russian text with collapsible content (no images inside)
    const russianHtml = formatRussianText(
      note.russian || '',
      note.inflection || '',
      note.russianLinks || []
    );

    // Russian images (non-collapsible, shown at the end)
    const russianImagesHtml = formatRussianImages(note.russianImages || []);

    // Format the English text with images and links (non-collapsible)
    const englishHtml = formatEnglishText(
      note.english || '',
      note.englishImages || [],
      note.englishLinks || []
    );

    const imgHtml = note.img ? `<img src="${note.img}" alt="illustration" loading="lazy">` : '';

    viewport.innerHTML = `
      <div class="block block-zh">
        <div class="block-label">中文</div>
        <div class="block-content">${chineseHtml} ${imgHtml}</div>
      </div>
      <div class="block block-en">
        <div class="block-label">English</div>
        <div class="block-content">${englishHtml}</div>
      </div>
      <div class="block block-ru">
        <div class="block-label">Русский</div>
        <div class="block-content">${russianHtml}${russianImagesHtml}</div>
      </div>
    `;
    
    // Apply the current language mode after rendering
    applyLanguageMode(currentLangMode);
  }

  function updateView() {
    if (searchMode && searchResults.length > 0) {
      const note = searchResults[searchResultsIndex];
      renderCard(note);
      counterDisplay.textContent = `${searchResultsIndex + 1} / ${searchResults.length}`;
      backFromSearchBtn.style.display = 'inline-flex';
      return;
    }
  
    if (cards.length === 0) {
      viewport.innerHTML = `<div style="color:#9bb0cc; text-align:center; padding:40px 10px; width:100%;">No cards. Add some data.</div>`;
      counterDisplay.textContent = '0 / 0';
      backFromSearchBtn.style.display = 'none';
      return;
    }
  
    // Check if current card has content in selected language
    if (currentLangMode !== 'all' && !hasLanguageContent(cards[currentIndex], currentLangMode)) {
      // Try to find the next card with content
      let found = false;
      for (let i = 0; i < cards.length; i++) {
        if (hasLanguageContent(cards[i], currentLangMode)) {
          currentIndex = i;
          found = true;
          break;
        }
      }
      if (!found) {
        renderEmptyState(currentLangMode);
        return;
      }
    }
  
    localStorage.setItem('currentCardIndex', currentIndex.toString());
    if (currentIndex >= cards.length) currentIndex = 0;
    const note = cards[currentIndex];
    renderCard(note);
    counterDisplay.textContent = `${currentIndex + 1} / ${cards.length}`;
    backFromSearchBtn.style.display = 'none';
  }

  function exitSearchMode() {
    searchMode = false;
    searchResults = [];
    searchResultsIndex = 0;
    searchArea.classList.remove('active');
    searchResultsBox.classList.remove('active');
    searchResultsBox.innerHTML = '';
    searchInput.value = '';
    backFromSearchBtn.style.display = 'none';
    if (cards.length > 0 && currentIndex < cards.length) {
      renderCard(cards[currentIndex]);
      counterDisplay.textContent = `${currentIndex + 1} / ${cards.length}`;
    } else {
      updateView();
    }
  }

  function performSearch(query) {
    const q = query.trim().toLowerCase();
    if (q === '') {
      searchResultsBox.classList.remove('active');
      searchResults = [];
      return;
    }

    const results = notes.filter(note => {
      const inChinese = note.chinese.toLowerCase().includes(q);
      const inEnglish = note.english.toLowerCase().includes(q);
      const inRussian = note.russian.toLowerCase().includes(q);
      return inChinese || inEnglish || inRussian;
    });

    searchResults = results;
    if (results.length === 0) {
      searchResultsBox.innerHTML = `
        <div class="result-item" style="color:#8b9bb0; justify-content:center; border-left-color: transparent;">
          <span style="opacity:0.6;">🔍 No matches found</span>
        </div>
      `;
      searchResultsBox.classList.add('active');
      return;
    }

    let html = '';
    results.forEach((note, idx) => {
      // Find which language matched and get the matching text snippet
      const matches = [];
      let matchText = '';
    
      if (note.chinese.toLowerCase().includes(q)) {
        matches.push({ lang: '中文', flag: '', text: note.chinese });
        matchText = note.chinese;
      }
      if (note.english.toLowerCase().includes(q)) {
        matches.push({ lang: 'English', flag: '', text: note.english });
        if (!matchText) matchText = note.english;
      }
      if (note.russian.toLowerCase().includes(q)) {
        matches.push({ lang: 'Русский', flag: '', text: note.russian });
       if (!matchText) matchText = note.russian;
      }
    
      // Highlight the matching text
      const highlightedText = matchText.replace(
        new RegExp(q, 'gi'), 
        (match) => `<span style="background: rgba(107, 140, 255, 0.3); padding: 1px 4px; border-radius: 4px; color: #6b8cff; font-weight: 600;">${match}</span>`
      );
    
      const matchTags = matches.map(m => 
        `<span class="result-lang-tag">${m.flag} ${m.lang}</span>`
      ).join('');
    
      html += `
        <div class="result-item" data-index="${idx}">
          <div style="flex: 1; min-width: 0;">
            <div style="font-weight: 500; margin-bottom: 4px;">${highlightedText}</div>
            <div style="display: flex; gap: 4px; flex-wrap: wrap;">
              ${matchTags}
            </div>
          </div>
          <div style="flex-shrink: 0; margin-left: 12px;">
            <span class="result-match">${matches.length} match${matches.length > 1 ? 'es' : ''}</span>
          </div>
        </div>
      `;
    });
  
    searchResultsBox.innerHTML = html;
    searchResultsBox.classList.add('active');

    searchResultsBox.querySelectorAll('.result-item').forEach(el => {
      el.addEventListener('click', function(e) {
        const idx = parseInt(this.dataset.index, 10);
        if (!isNaN(idx) && idx < searchResults.length) {
          searchResultsIndex = idx;
          searchMode = true;
          renderCard(searchResults[idx]);
          counterDisplay.textContent = `${idx + 1} / ${searchResults.length}`;
          backFromSearchBtn.style.display = 'inline-flex';
          searchResultsBox.classList.remove('active');
          searchArea.classList.remove('active');
        }
      });
    });
  }

  // ---------- event listeners ----------
  shuffleBtn.addEventListener('click', function() {
    if (searchMode) exitSearchMode();
    if (cards.length > 1) {
      shuffleArray(cards);
      currentIndex = 0;
    
      // If not in 'all' mode, find first card with content
      if (currentLangMode !== 'all') {
        let found = false;
        for (let i = 0; i < cards.length; i++) {
          if (hasLanguageContent(cards[i], currentLangMode)) {
            currentIndex = i;
          found = true;
            break;
          }
        }
        if (!found) {
          renderEmptyState(currentLangMode);
          return;
        }
      }
      updateView();
    }
  });

  prevBtn.addEventListener('click', function() {
    if (searchMode && searchResults.length > 0) {
      searchResultsIndex = (searchResultsIndex - 1 + searchResults.length) % searchResults.length;
      renderCard(searchResults[searchResultsIndex]);
      counterDisplay.textContent = `${searchResultsIndex + 1} / ${searchResults.length}`;
      return;
    }
    if (cards.length === 0) return;
  
    // Find previous card with content in the current language
    let newIndex = currentIndex;
    let attempts = 0;
  
    do {
      newIndex = (newIndex - 1 + cards.length) % cards.length;
      attempts++;
    } while (attempts < cards.length && 
              !hasLanguageContent(cards[newIndex], currentLangMode) && 
              currentLangMode !== 'all');
  
    if (hasLanguageContent(cards[newIndex], currentLangMode) || currentLangMode === 'all') {
      currentIndex = newIndex;
      updateView();
    }
  });

  nextBtn.addEventListener('click', function() {
    if (searchMode && searchResults.length > 0) {
      searchResultsIndex = (searchResultsIndex + 1) % searchResults.length;
      renderCard(searchResults[searchResultsIndex]);
      counterDisplay.textContent = `${searchResultsIndex + 1} / ${searchResults.length}`;
      return;
    }
    if (cards.length === 0) return;
  
    // Find next card with content in the current language
    let newIndex = currentIndex;
    let attempts = 0;
  
    do {
      newIndex = (newIndex + 1) % cards.length;
      attempts++;
    } while (attempts < cards.length && 
            !hasLanguageContent(cards[newIndex], currentLangMode) && 
            currentLangMode !== 'all');
  
    if (hasLanguageContent(cards[newIndex], currentLangMode) || currentLangMode === 'all') {
      currentIndex = newIndex;
      updateView();
    }
  });

  searchToggleBtn.addEventListener('click', function() {
    const isActive = searchArea.classList.contains('active');
    if (isActive) {
      exitSearchMode();
    } else {
      searchArea.classList.add('active');
      searchInput.focus();
      if (!searchMode) {
        searchResultsBox.classList.remove('active');
        searchResultsBox.innerHTML = '';
        searchInput.value = '';
      }
    }
  });

  searchInput.addEventListener('input', function() {
    const query = this.value;
    if (query.trim() === '') {
      searchResultsBox.classList.remove('active');
      searchResults = [];
      return;
    }
    performSearch(query);
  });

  searchClearBtn.addEventListener('click', function() {
    searchInput.value = '';
    searchResultsBox.classList.remove('active');
    searchResults = [];
    searchInput.focus();
    if (!searchMode) updateView();
  });

  backFromSearchBtn.addEventListener('click', function() {
    exitSearchMode();
    if (cards.length > 0 && currentIndex < cards.length) {
      renderCard(cards[currentIndex]);
      counterDisplay.textContent = `${currentIndex + 1} / ${cards.length}`;
    } else {
      updateView();
    }
  });

  // Language toggle event listener
  langToggleBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    toggleLanguageMode();
  });

  // ---------- init ----------
  function init() {
    cards = [...notes];
  
    // Try to get saved index from localStorage
    const savedIndex = localStorage.getItem('currentCardIndex');
  
    if (savedIndex !== null && parseInt(savedIndex) < cards.length) {
      currentIndex = parseInt(savedIndex);
    } else {
      currentIndex = 0;
    }
  
    // shuffleArray(cards);
    searchMode = false;
    backFromSearchBtn.style.display = 'none';
  
    // Initialize language toggle
    currentLangMode = 'all';
    updateLangToggle();
  
    // Make sure we start on a valid card
    if (cards.length > 0 && !hasLanguageContent(cards[currentIndex], currentLangMode)) {
      findNextValidCard(currentIndex);
    } else {
      updateView();
    }
  }

  init();
})();

// Update the toggle function to support both click and touch
function toggleCollapsible(element) {
  element.classList.toggle('active');
  const content = element.nextElementSibling;
  if (content && content.classList.contains('collapsible-content')) {
    content.classList.toggle('open');
  }
}

// Add touch event support
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.collapsible-trigger').forEach(el => {
    el.addEventListener('touchstart', function(e) {
      // Prevent double-tap zoom on mobile
      e.preventDefault();
      toggleCollapsible(this);
    });
  });
});