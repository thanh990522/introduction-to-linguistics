/* Unit 1. Morphemes (sách trang 9–16 và 36–40) */
(function () {
  const { p, lead, h, h3, q, ul, tl, tb, cards, eq, tip, more, fix, sum, map, w, ex, html, nm } = LX.B;
  const page = (o) => LX.page('morph', { unit: 'u1', ...o });
  const YN = ['Là hình vị', 'Không phải'];

  /* =============== §1 =============== */
  page({
    id: 'u1-1', nav: '1. Hình vị là gì?', short: 'Unit 1, mục 1', en: 'What is a morpheme?', vi: 'Hình vị là gì?', pg: '9',
    blocks: [
      lead('A morpheme is the smallest unit of a language that has meaning.', 'Hình vị là đơn vị nhỏ nhất có nghĩa của ngôn ngữ.'),
      tip('Hãy hình dung một từ là một mô hình xếp gạch. **Hình vị** là viên gạch nhỏ nhất **còn mang nghĩa**. Đập nhỏ hơn nữa thì chỉ còn âm thanh, nghĩa biến mất.', 'Hình dung nhanh'),
      h('1', 'Two definitions', 'Hai định nghĩa', '9'),
      q('‘A morpheme is the smallest meaningful unit in a language.’', 'Richards, Platt & Weber (1987: 183)', 'Hình vị là đơn vị có nghĩa nhỏ nhất trong một ngôn ngữ.'),
      p('Stageberg (1965: 85) turns this into a test: a morpheme is ‘a short segment of language that meets three criteria’.', 'Stageberg (1965: 85) biến định nghĩa trên thành phép thử: hình vị là một đoạn ngắn của ngôn ngữ thoả **ba tiêu chí** sau.'),
      cards([
        { ic: 'lightbulb', en: '1. It has meaning', vi: 'Có nghĩa', body: ['‘It is a word or part of a word that has meaning.’', 'Nó là một từ, hoặc một phần của từ, có nghĩa.'] },
        { ic: 'scissors', en: '2. It cannot be cut further', vi: 'Không cắt nhỏ được nữa', body: ['‘It cannot be divided into smaller meaningful parts without violation of its meaning or without meaningless remainders.’', 'Nếu cắt tiếp, nghĩa gốc sẽ bị phá vỡ hoặc còn thừa lại những mẩu vô nghĩa.'] },
        { ic: 'repeat', en: '3. It recurs', vi: 'Gặp lại ở từ khác', body: ['‘It recurs in different verbal environments with a relatively stable meaning.’', 'Nó xuất hiện lại trong những từ khác với nghĩa tương đối ổn định.'] },
      ], { min: 260 }),
      tip('Ba câu hỏi để thử một mảnh bất kỳ: **Có nghĩa không? Cắt nữa được không? Gặp lại ở từ khác không?** Trả lời ~có, không, có~ thì đó là hình vị.'),

      h('2', 'Meaning may be lexical or grammatical', 'Nghĩa có thể là nghĩa từ vựng hoặc nghĩa ngữ pháp', '9'),
      tl([
        { t: 'un-:p=không kind:b=tử_tế', say: 'unkind', en: '*unkind* has two morphemes. The base *kind* means ‘friendly and thoughtful to others’, the prefix *un–* means ‘not’. Both meanings are **lexical**.', vi: '*unkind* có hai hình vị. Căn tố *kind* nghĩa là ‘tử tế, chu đáo’, tiền tố *un–* nghĩa là ‘không’. Cả hai đều có **nghĩa từ vựng**, tức nghĩa tra được trong từ điển.' },
        { t: 'talk:b=nói -s:i=ngôi_ba_số_ít,_hiện_tại', say: 'talks', en: '*talks* also has two. The base *talk* means ‘say something’. The suffix *–s* has no lexical meaning; it only shows that the verb is third person singular, present tense.', vi: '*talks* cũng có hai hình vị. Căn tố *talk* nghĩa là ‘nói’. Hậu tố *–s* không có nghĩa từ vựng; nó chỉ cho biết động từ ở ngôi thứ ba số ít, thì hiện tại. Đó là **nghĩa ngữ pháp**.' },
      ]),
      p('So a morpheme is recognised **either** by its lexical meaning **or** by its grammatical meaning.', 'Vậy ta nhận ra một hình vị **hoặc** nhờ nghĩa từ vựng, **hoặc** nhờ nghĩa ngữ pháp của nó.'),

      h('3', 'Criterion 2 at work: straight', 'Thử tiêu chí 2 với từ straight', '9'),
      p('*Straight* means ‘without a bend or curve’. We can find real words inside it, but none of them has anything to do with that meaning, and each cut leaves a scrap that means nothing.', '*Straight* nghĩa là ‘thẳng, không cong’. Bên trong nó có thể tìm thấy những từ có thật, nhưng không từ nào liên quan đến nghĩa ‘thẳng’, và mỗi lần cắt đều thừa ra một mẩu vô nghĩa.'),
      tb({ head: ['Nhát cắt (theo âm)', 'Phần giống một từ có thật', 'Nghĩa của phần đó', 'Mẩu thừa vô nghĩa'], rows: [
        ['{/s–/} + {/treɪt/}', '*trait* {/treɪt/}', 'nét tính cách', '{/s–/}'],
        ['{/st–/} + {/reɪt/}', '*rate* {/reɪt/}', 'tỉ lệ, tốc độ', '{/st–/}'],
        ['{/str–/} + {/eɪt/}', '*ate* {/eɪt/}', 'đã ăn (quá khứ của *eat*)', '{/str–/}'],
      ] }),
      p('Both warnings in criterion 2 apply, so *straight* must be counted as **one morpheme**.', 'Cả hai dấu hiệu nêu trong tiêu chí 2 đều xuất hiện: nghĩa gốc bị phá vỡ và có mẩu thừa. Vì thế *straight* là **một hình vị**.'),

      h('4', 'Criterion 3 at work: –en in brighten', 'Thử tiêu chí 3 với –en trong brighten', '9'),
      p('*Bright* means ‘light’ and *brighten* means ‘make light’, so *–en* seems to mean ‘make’. The same piece turns up with the same meaning in many other verbs. That is what makes it a morpheme.', '*Bright* là ‘sáng’, *brighten* là ‘làm cho sáng’, vậy *–en* có vẻ nghĩa là ‘làm cho’. Mảnh này gặp lại ở nhiều động từ khác với đúng nghĩa đó. Vì thế nó là một hình vị.'),
      tl([
        { t: 'bright:b=sáng -en:d=làm_cho', say: 'brighten', vi: 'làm cho sáng lên' }, { t: 'cheap:b=rẻ -en:d=làm_cho', say: 'cheapen', vi: 'làm cho rẻ đi, hạ giá trị' },
        { t: 'dark:b=tối -en:d=làm_cho', say: 'darken', vi: 'làm cho tối đi' }, { t: 'deep:b=sâu -en:d=làm_cho', say: 'deepen', vi: 'làm cho sâu thêm' },
        { t: 'soft:b=mềm -en:d=làm_cho', say: 'soften', vi: 'làm cho mềm ra (chữ *t* câm: {/ˈsɒfn/})' }, { t: 'stiff:b=cứng -en:d=làm_cho', say: 'stiffen', vi: 'làm cho cứng lại' },
      ], 'two'),

      ex({ id: 'q', title: 'Kiểm tra nhanh', own: 'câu hỏi thêm, ngoài sách', type: 'choice', opts: YN, cols: 2,
        en: 'Is the underlined part a morpheme? Use the three criteria above.', vi: 'Phần gạch chân có phải là một hình vị không? Hãy dùng ba tiêu chí ở trên.',
        items: [
          { q: '*teach<u>er</u>*', a: 0, w: '*–er* nghĩa là ‘người làm việc gì’, gặp lại ở *singer, writer, worker*. Cắt ra, phần còn lại *teach* vẫn có nghĩa.' },
          { q: '*butt<u>er</u>*', a: 1, w: '*butter* ‘bơ’ không phải là ‘người hay vật *butt*’. Cắt ra thì nghĩa ‘bơ’ mất hẳn. Cả từ là một hình vị.' },
          { q: '*<u>re</u>write*', a: 0, w: '*re–* nghĩa là ‘lại, lần nữa’: viết lại. Gặp lại ở *replay, rebuild, reopen*.' },
          { q: '*<u>re</u>ady*', a: 1, w: '*ready* ‘sẵn sàng’ không có nghĩa ‘lại’, và *–ady* là mẩu thừa vô nghĩa.' },
          { q: '*book<u>s</u>*', a: 0, w: '*–s* mang nghĩa ngữ pháp ‘nhiều hơn một’. Không có nghĩa từ vựng nhưng vẫn là hình vị.' },
          { q: '*bu<u>s</u>*', a: 1, w: '*bus* là số ít. Chữ *s* chỉ là một phần của âm thanh trong từ, bỏ đi thì *bu–* không có nghĩa.' },
          { q: '*<u>un</u>happy*', a: 0, w: '*un–* nghĩa là ‘không’, gặp lại ở *unkind, unable, untrue*.' },
          { q: '*<u>un</u>cle*', a: 1, w: '*uncle* ‘chú, bác, cậu’ không phải là ‘không cle’. Phần *–cle* vô nghĩa, cả từ là một hình vị.' },
        ] }),
      sum(
        ['A morpheme is the smallest meaningful unit.', 'Hình vị là đơn vị nhỏ nhất có nghĩa.'],
        ['Three criteria: it has meaning, it cannot be cut further, it recurs with a stable meaning.', 'Ba tiêu chí: có nghĩa, không cắt nhỏ được nữa, gặp lại ở từ khác với nghĩa ổn định.'],
        ['Its meaning may be lexical (*un–*, *kind*) or grammatical (*–s* in *talks*).', 'Nghĩa có thể là nghĩa từ vựng (*un–*, *kind*) hoặc nghĩa ngữ pháp (*–s* trong *talks*).'],
      ),
    ],
  });

  /* =============== §2 =============== */
  const lane = (word, ipa, syl, mor, vi) => `<div class="lane"><div class="lnw"><b lang="en">${word}</b>${LX.say(word)}<span class="ipa">/${ipa}/</span></div>
    <div class="lnr"><span>Âm tiết: ${syl.length}</span><div>${syl.map((s) => `<i class="syl ipa">${s}</i>`).join('')}</div></div>
    <div class="lnr"><span>Hình vị: ${LX.parseTiles(mor).length}</span><div>${LX.tiles(mor)}</div></div><p>${LX.md(vi)}</p></div>`;
  page({
    id: 'u1-2', nav: '2. Phân biệt với âm vị, âm tiết, từ', short: 'Unit 1, mục 2', en: 'Morphemes vs. phonemes, syllables and words', vi: 'Phân biệt hình vị với âm vị, âm tiết và từ', pg: '9–11',
    blocks: [
      lead('Units of sound and units of meaning do not have to match.', 'Đơn vị âm thanh và đơn vị ý nghĩa không nhất thiết trùng nhau.'),
      tb({ cap: 'Bốn đơn vị dễ lẫn', head: ['Đơn vị', 'Tiếng Việt', 'Có nghĩa?', 'Vai trò', 'Ví dụ'], rows: [
        ['*phoneme*', 'âm vị', 'Không', 'Âm nhỏ nhất giúp phân biệt nghĩa', '{/p/} trong *pin*'],
        ['*syllable*', 'âm tiết', 'Không xét nghĩa', 'Đơn vị ngữ âm, đơn vị của phát âm', '*li–on* có 2 âm tiết'],
        ['*morpheme*', 'hình vị', 'Có', 'Đơn vị cơ bản của hình thái học', '*un–*, *kind*, *–s*'],
        ['*word*', 'từ', 'Có', 'Do một hay nhiều hình vị tạo thành', '*unkind*'],
      ] }),
      h('2.1', 'Morphemes vs. phonemes', 'Hình vị và âm vị', '9–10'),
      p('A morpheme has meaning; a phoneme has none. Phonemes still matter for meaning, because their **distinctive features** keep words apart.', 'Hình vị có nghĩa, âm vị thì không. Tuy vậy âm vị vẫn quan trọng với nghĩa, vì các **nét khu biệt** của chúng giúp ta phân biệt từ này với từ kia.'),
      tb({ head: ['Cặp từ', 'Chỗ khác nhau', 'Nét khu biệt'], rows: [
        ['*bitch* {/bɪtʃ/} và *pitch* {/pɪtʃ/}', 'phụ âm đầu {/b/} – {/p/}', '{/b/} [− aspirated] không bật hơi; {/p/} [+ aspirated] bật hơi'],
        ['*pin* {/pɪn/} và *pan* {/pæn/}', 'nguyên âm {/ɪ/} – {/æ/}', '{/ɪ/} [+ close, − open] khép; {/æ/} [+ open, − close] mở'],
      ] }),
      p('A morpheme may be just one phoneme long, like the {/–z/} of *goes*. But the phoneme {/z/} and that morpheme are not the same thing: {/z/} also occurs in many words where it has nothing to do with ‘third person singular’.', 'Một hình vị có thể chỉ dài đúng một âm vị, như {/–z/} trong *goes*. Nhưng âm vị {/z/} và hình vị đó không phải là một: {/z/} còn xuất hiện trong rất nhiều từ khác mà chẳng dính gì đến nghĩa ‘ngôi thứ ba số ít’.'),
      cards([
        { tiles: 'go:b -es:i', ex: '*goes* {/ɡəʊz/}', body: '{/–z/} **là hình vị**: báo ngôi thứ ba số ít, hiện tại.' },
        { tiles: 'zoo:b', ex: '*zoo* {/zuː/} ‘sở thú’', body: '{/z/} **chỉ là âm vị**: một phần của khối âm *zoo*.' },
        { tiles: 'rose:b', ex: '*rose* {/rəʊz/} ‘hoa hồng’', body: '{/z/} **chỉ là âm vị**, dù cũng đứng cuối từ như trong *goes*.' },
      ], { min: 220 }),
      p('Most morphemes are short strings of phonemes. {of} has two, {/ɒ/} and {/v/}; {strange} has six, {/s, t, r, eɪ, n, dʒ/}. Most English morphemes fall between these two: roughly two to six phonemes.', 'Phần lớn hình vị là những chuỗi âm vị ngắn. {of} có hai âm vị, {/ɒ/} và {/v/}; {strange} có sáu, {/s, t, r, eɪ, n, dʒ/}. Đa số hình vị tiếng Anh dài trong khoảng đó: chừng hai đến sáu âm vị.'),

      h('2.2', 'Morphemes vs. syllables', 'Hình vị và âm tiết', '10'),
      p('A morpheme sometimes coincides with a syllable, as in *strange*. That is an accident. Many words of several syllables contain a single morpheme, and one syllable can hold two morphemes.', 'Đôi khi một hình vị trùng khít một âm tiết, như *strange*. Đó chỉ là ngẫu nhiên. Nhiều từ đa âm tiết chỉ có một hình vị, và ngược lại một âm tiết có thể chứa hai hình vị.'),
      html(`<div class="lanes">${[
        lane('strange', 'streɪndʒ', ['streɪndʒ'], 'strange:b', 'Trùng khít: 1 âm tiết, 1 hình vị.'),
        lane('lion', 'ˈlaɪən', ['laɪ', 'ən'], 'lion:b', 'Hai âm tiết, một hình vị.'),
        lane('crocodile', 'ˈkrɒkədaɪl', ['krɒ', 'kə', 'daɪl'], 'crocodile:b', 'Ba âm tiết, một hình vị.'),
        lane('Connecticut', 'kəˈnetɪkət', ['kə', 'ne', 'tɪ', 'kət'], 'Connecticut:b', 'Bốn âm tiết, một hình vị (tên một bang của Mỹ).'),
        lane('goes', 'ɡəʊz', ['ɡəʊz'], 'go:b -es:i', 'Ngược lại: một âm tiết, hai hình vị {/ɡəʊ/} + {/–z/}.'),
      ].join('')}</div>`),
      p('So a morpheme can be one syllable, several whole syllables, or only part of a syllable. The syllable is a **phonological** unit; the morpheme is the basic unit of **morphology**. In technical terms, *crocodile* is **poly-syllabic** but **mono-morphemic**, while *goes* is **mono-syllabic** but **poly-morphemic**.', 'Tóm lại, một hình vị có thể là một âm tiết, vài âm tiết trọn vẹn, hoặc chỉ một phần của âm tiết. Âm tiết là đơn vị của **ngữ âm**; hình vị là đơn vị cơ bản của **hình thái học**. Nói theo thuật ngữ: *crocodile* **đa âm tiết** (*poly-syllabic*) nhưng **đơn hình vị** (*mono-morphemic*); *goes* **đơn âm tiết** (*mono-syllabic*) nhưng **đa hình vị** (*poly-morphemic*).'),
      more('Người Việt dễ đánh đồng “một tiếng” với “một hình vị”, vì trong tiếng Việt hầu hết hình vị dài đúng một âm tiết: ~nhà, học, đẹp~. Nhưng ngay trong tiếng Việt cũng có ngoại lệ, chẳng hạn từ mượn ~cà phê~: hai âm tiết mà chỉ một hình vị, vì tách riêng ~cà~ và ~phê~ thì không còn nghĩa ‘cà phê’. Sang tiếng Anh, sự lệch nhau giữa âm tiết và hình vị là chuyện thường ngày, nên đừng đếm âm tiết để đếm hình vị.', { title: 'So sánh với tiếng Việt', src: '[Wikipedia: Vietnamese morphology](https://en.wikipedia.org/wiki/Vietnamese_morphology); quan điểm “tiếng” là đơn vị gốc của ngữ pháp tiếng Việt (Nguyễn Tài Cẩn) được bàn tại [Tạp chí Khoa học ĐHQG Hà Nội](https://js.vnu.edu.vn/FS/article/view/1106/1074)' }),

      h('2.3', 'Morphemes vs. words', 'Hình vị và từ', '10–11'),
      p('Words are built of morphemes; morphemes are the constituents of words. A word may contain one morpheme or many.', 'Từ được cấu tạo từ hình vị; hình vị là thành tố của từ. Một từ có thể gồm một hoặc nhiều hình vị.'),
      html(`<div class="lad">${[
        ['1', ['boy:b=cậu_bé', 'desire:b=ham_muốn'], ['boy', 'desire']],
        ['2', ['boy:b -ish:d=có_vẻ', 'desir(e):b -able:d=đáng'], ['boyish', 'desirable']],
        ['3', ['boy:b -ish:d -ness:d=sự,_tính', 'desir(e):b -abil:d -ity:d=sự,_tính'], ['boyishness', 'desirability']],
        ['4', ['gentle:b=lịch_thiệp man:b=người -li:d=như -ness:d=sự,_tính', 'un-:p=không desir(e):b -abil:d -ity:d'], ['gentlemanliness', 'undesirability']],
        ['5', ['un-:p=không gentle:b man:b -li:d -ness:d'], ['ungentlemanliness']],
        ['7', ['anti-:p=chống dis-:p=làm_ngược_lại establish:b=thiết_lập -ment:d=sự -ari:d=thuộc_về -an:d=người -ism:d=chủ_nghĩa'], ['antidisestablishmentarianism']],
      ].map(([n, ts, ws]) => `<div class="ldr"><span class="ldn">${n}<small>hình vị</small></span><div>${ts.map((t, i) => `<div class="tlr">${LX.say(ws[i])}${LX.tiles(t, true)}</div>`).join('')}</div></div>`).join('')}</div>`),
      p('Spelling often shifts at the seams: *desire* loses its *e* before *–able*, *–able* becomes *–abil–* before *–ity*, and *–ly* becomes *–li–* before *–ness*. The morphemes are the same.', 'Ở chỗ ghép nối, chính tả hay thay đổi: *desire* rụng *e* trước *–able*, *–able* thành *–abil–* trước *–ity*, *–ly* thành *–li–* trước *–ness*. Hình vị thì vẫn là hình vị đó.'),

      ex({ id: 'q', title: 'Kiểm tra nhanh', own: 'câu hỏi thêm, ngoài sách', type: 'choice', opts: ['1', '2', '3'], cols: 2, en: 'How many **morphemes** does each word have? Do not count syllables.', vi: 'Mỗi từ sau có mấy **hình vị**? Đừng đếm âm tiết.',
        items: [
          { q: '*elephant*', say: 'elephant', a: 0, w: '3 âm tiết nhưng chỉ 1 hình vị: *ele–* hay *–phant* đều không có nghĩa riêng.' },
          { q: '*cats*', say: 'cats', a: 1, w: '1 âm tiết nhưng 2 hình vị: [[cat:b -s:i]]. Đuôi *–s* chỉ là một phụ âm nên không thêm âm tiết nào, nhưng vẫn mang nghĩa ‘số nhiều’.' },
          { q: '*banana*', say: 'banana', a: 0, w: '3 âm tiết {/bəˈnɑːnə/} nhưng 1 hình vị: *ba–*, *–na–* đều không có nghĩa riêng.' },
          { q: '*unlocks*', say: 'unlocks', a: 2, w: '2 âm tiết, 3 hình vị: [[un-:p lock:b -s:i]]. *un–* ‘làm ngược lại’, *lock* ‘khoá’, *–s* cho biết chủ ngữ là ngôi thứ ba số ít.' },
          { q: '*singer*', say: 'singer', a: 1, w: '[[sing:b -er:d]] *sing* ‘hát’ + *–er* ‘người làm việc gì’ = ‘người hát’. Cả hai mảnh đều có nghĩa.' },
          { q: '*finger*', say: 'finger', a: 0, w: 'Nhìn giống *singer* nhưng *finger* ‘ngón tay’ không phải ‘người *fing*’. Cả từ là 1 hình vị.' },
        ] }),
      sum(
        ['Morphemes have meaning; phonemes only distinguish meaning.', 'Hình vị có nghĩa; âm vị chỉ giúp phân biệt nghĩa.'],
        ['A morpheme and a syllable coincide only by accident.', 'Hình vị và âm tiết chỉ trùng nhau một cách ngẫu nhiên.'],
        ['Words consist of one or more morphemes.', 'Từ gồm một hoặc nhiều hình vị.'],
      ),
    ],
  });

  /* =============== §3 =============== */
  page({
    id: 'u1-3', nav: '3. Phân loại hình vị', short: 'Unit 1, mục 3', en: 'Classification of morphemes', vi: 'Phân loại hình vị', pg: '11–14',
    blocks: [
      lead('Two questions sort every morpheme: can it stand alone, and does it carry the main meaning?', 'Hai câu hỏi đủ để xếp loại mọi hình vị: nó đứng một mình được không, và nó có mang nghĩa chính của từ không?'),
      map('Toàn cảnh cách phân loại', { en: 'Morpheme', vi: 'hình vị', kids: [
        { en: 'Free', vi: 'tự do: dùng một mình được', kids: [{ k: 'b', en: 'Free base', vi: 'căn tố tự do', x: 'break, act, friend' }] },
        { en: 'Bound', vi: 'phụ thuộc: phải gắn vào hình vị khác', kids: [
          { k: 'bb', en: 'Bound base', vi: 'căn tố phụ thuộc', x: 'audi–, –cide, pend–' },
          { en: 'Affix', vi: 'phụ tố', kids: [
            { en: 'By position', vi: 'theo vị trí', kids: [{ k: 'p', en: 'Prefix', vi: 'tiền tố', x: 'un–, re–' }, { k: 'x', en: 'Infix', vi: 'trung tố', x: '–um– (Tagalog)' }, { en: 'Suffix', vi: 'hậu tố', x: '–ness, –s' }] },
            { en: 'By function', vi: 'theo chức năng', kids: [{ k: 'i', en: 'Inflectional', vi: 'biến tố: chỉ có 8 đuôi', x: '–s, –ing, –ed…' }, { k: 'd', en: 'Derivational', vi: 'phái sinh: tạo từ mới', x: '–al, dis–, –ish…' }] },
          ] },
        ] },
      ] }),
      p('Bases can be free or bound. Affixes are almost always bound.', 'Căn tố có thể tự do hoặc phụ thuộc. Phụ tố thì hầu như luôn phụ thuộc.'),

      h('3.1', 'Free vs. bound morphemes', 'Hình vị tự do và hình vị phụ thuộc', '11'),
      p('Three authors define the pair in almost the same way.', 'Ba tác giả định nghĩa cặp khái niệm này gần như giống nhau.'),
      tb({ head: ['Nguồn', 'Free morpheme · hình vị tự do', 'Bound morpheme · hình vị phụ thuộc'], cls: 'lay', rows: [
        ['Stageberg (1965: 87)', '<span class="en" lang="en">‘one that can be uttered alone with meaning’</span><br>nói ra một mình vẫn có nghĩa', '<span class="en" lang="en">‘cannot be uttered alone with meaning. It is always annexed to one or more morphemes to form a word’</span><br>nói một mình thì không có nghĩa; luôn phải ghép với một hay nhiều hình vị khác để thành từ'],
        ['Richards, Platt & Weber (1987: 31)', '<span class="en" lang="en">‘can be used on its own’</span><br>dùng độc lập được', '<span class="en" lang="en">‘is never used alone but must be used with another morpheme’</span><br>không bao giờ dùng một mình mà phải đi với hình vị khác'],
        ['Jackson (1980: 53)', '<span class="en" lang="en">‘may stand alone as words in their own right, as well as enter into the structure of other words’</span><br>tự thân là từ, đồng thời tham gia cấu tạo từ khác', '<span class="en" lang="en">‘may occur only if they combine with another morpheme’</span><br>chỉ xuất hiện khi kết hợp với hình vị khác'],
      ] }),
      tl([
        { t: 'drink:b=uống', en: '*Drink* is free: it is a word by itself, and a free base inside *drinkable, undrinkable, drinking-water, drinking-fountain*.', vi: '*Drink* là hình vị tự do: tự nó là một từ, đồng thời là căn tố tự do trong *drinkable* ‘uống được’, *undrinkable* ‘không uống được’, *drinking-water* ‘nước uống’, *drinking-fountain* ‘vòi nước uống công cộng’.' },
        { t: '-ing:i=đang', en: '*–ing* {/–ɪŋ/} is bound: it must follow a verb, as in *writing, living, driving*.', vi: '*–ing* {/–ɪŋ/} là hình vị phụ thuộc: phải đi sau một động từ, như *writing, living, driving*.' },
      ]),

      h('3.2', 'Bases (roots) vs. affixes', 'Căn tố (gốc từ) và phụ tố', '12'),
      p('A **base**, also called a **root**, is ‘that morpheme in a word that has the principal meaning’ (Stageberg, 1965: 87–88). It is the centre of the word. Bases come in two kinds.', '**Căn tố** (*base*, còn gọi là *root*) là ‘hình vị mang nghĩa chính trong từ’ (Stageberg, 1965: 87–88). Nó là trung tâm của từ. Có hai loại căn tố.'),
      cards([
        { en: 'Free base', vi: 'Căn tố tự do', body: ['A base ‘which may be a word on its own right once the other morphemes have been stripped away’ (Jackson, 1980: 53).', 'Gỡ hết các hình vị khác ra, phần còn lại vẫn tự nó là một từ.'], tiles: ['un-:p break:b -able:d', 'de-:p act:b -iv:d -at:d -ed:i', 'friend:b -ship:d'], ex: '*unbreakable* không thể vỡ · *deactivated* bị vô hiệu hoá · *friendship* tình bạn' },
        { en: 'Bound base', vi: 'Căn tố phụ thuộc', body: ['It carries the principal meaning but never occurs on its own; it only joins other bound morphemes.', 'Mang nghĩa chính của từ nhưng không bao giờ đứng một mình; chỉ ghép với các hình vị phụ thuộc khác.'], tiles: ['audi-:bb -ence:d', 'sui-:bb -cide:bb', 'pend-:bb -ant:d'], ex: '*audi–* ‘nghe’: *audience, audible, audition, auditory, auditorium* · *–cide* ‘giết’: *suicide, patricide, matricide, infanticide* · *pend–* ‘treo’: *suspender, pendant, pendulum*' },
      ], { min: 330 }),
      tip('Căn tố phụ thuộc tiếng Anh rất giống nhiều yếu tố Hán Việt. Ai cũng hiểu ~thuỷ~ trong ~thuỷ sinh, thuỷ sản~ nghĩa là ‘nước’, nhưng không ai nói “uống một ly thuỷ”. *Aqua–* trong *aquatic* (thuỷ sinh), *aquarium* (bể cá) cũng như vậy.', 'Liên hệ tiếng Việt'),
      p('An **affix** is a morpheme, usually bound, ‘that occurs before or behind a base’ (Stageberg, 1965: 87). Affixes are classified in two ways: by position and by function.', '**Phụ tố** (*affix*) là hình vị, thường là phụ thuộc, ‘đứng trước hoặc sau căn tố’ (Stageberg, 1965: 87). Phụ tố được phân loại theo hai cách: theo vị trí và theo chức năng.'),

      h('3.3', 'Affixes by position', 'Phụ tố theo vị trí', '12'),
      cards([
        { en: 'Prefix', vi: 'Tiền tố', body: ['It comes **before** the base.', 'Đứng **trước** căn tố.'], tiles: ['im-:p -port:bb', 'pre-:p fix:b', 're-:p consider:b', 'un-:p kind:b', 'under-:p state:b', 'over-:p react:b'], ex: 'nhập khẩu · tiền tố · xem xét lại · không tử tế · nói giảm đi · phản ứng thái quá' },
        { en: 'Suffix', vi: 'Hậu tố', body: ['It comes **after** the base.', 'Đứng **sau** căn tố.'], tiles: ['shrink:b -age:d', 'nois(e):b -y:d', 'quick:b -ly:d', 'nail:b -s:i', 'dream:b -ed:i', 'mouse:b -like:d'], ex: 'sự co lại · ồn ào · một cách nhanh chóng · những cái đinh, móng tay · đã mơ · giống chuột' },
        { en: 'Infix', vi: 'Trung tố', body: ['It is inserted **inside** a word. The book’s example is Tagalog *–um–*: *sulat* ‘write’ → *sumulat* ‘wrote’.', 'Chen vào **giữa** từ. Sách nêu ví dụ tiếng Tagalog: *–um–* chen vào *sulat* ‘viết’ thành *sumulat* ‘đã viết’.'], tiles: ['s-:b -um-:x -ulat:b'] },
      ], { min: 280 }),
      fix('Sách nói *–um–* trong tiếng Tagalog cho biết động từ ở **thì quá khứ**. Các mô tả ngày nay cho rằng tiếng Tagalog đánh dấu **thể** (hành động đã hoàn thành) chứ không phải thì, và *–um–* đồng thời báo rằng câu lấy **người thực hiện** làm trọng tâm. Dịch *sumulat* là ‘đã viết’ vẫn đúng. Nguồn: [Wiktionary: –um–](https://en.wiktionary.org/wiki/-um-); [Đại học Hawaiʻi: ngữ pháp tiếng Filipino](https://hawaii.edu/filipino/Grammar_Topics/Grammar_2-2.html).', '12'),
      p('An affix can attach directly to a base, or to a larger construction that already contains several morphemes.', 'Phụ tố có thể gắn thẳng vào căn tố, hoặc gắn vào một khối lớn hơn đã gồm nhiều hình vị.'),
      tl([
        { t: 'work:b -s:i', say: 'works', en: '*work* + *–s* = *works*', vi: 'gắn vào căn tố' },
        { t: 'work:b -er:d -s:i', say: 'workers', en: '*worker* + *–s* = *workers*', vi: 'gắn vào căn tố + hậu tố' },
        { t: 'work:b shop:b -s:i', say: 'workshops', en: '*workshop* + *–s* = *workshops*', vi: 'gắn vào hai căn tố ghép lại' },
      ], 'three'),

      h('3.4', 'Affixes by function', 'Phụ tố theo chức năng', '12–13'),
      h3('a', 'Inflectional affixes: only eight in English', 'Phụ tố biến tố: tiếng Anh chỉ có tám'),
      q('‘which are always suffixes in English, perform a grammatical function; they are representatives of grammatical categories’', 'Jackson (1980: 53)', 'Trong tiếng Anh luôn là hậu tố, giữ chức năng ngữ pháp; chúng đại diện cho các phạm trù ngữ pháp.'),
      tb({ cap: 'Tám hậu tố biến tố', pg: '13', head: ['Ký hiệu', 'Tên gọi', 'Gắn vào', 'Ví dụ trong sách'], rows: [
        ['{S1}', 'số nhiều của danh từ<br><span lang="en">noun plural</span>', 'danh từ', '*book–s, apple–s, box–es*'],
        ['{S2}', 'sở hữu cách của danh từ<br><span lang="en">noun possessive</span>', 'danh từ', '*man–’s, girl–’s, students–’, Alice–’s*'],
        ['{S3}', 'ngôi thứ ba số ít, hiện tại đơn<br><span lang="en">verb third person singular present</span>', 'động từ', '*walk–s, find–s, mix–es*'],
        ['{ing1}', 'hiện tại phân từ<br><span lang="en">verb present participle</span>', 'động từ', '*play–ing, typ(e)–ing, dig(g)–ing*'],
        ['{D1}', 'quá khứ đơn<br><span lang="en">verb past simple</span>', 'động từ', '*flow–ed, work–ed, creat(e)–ed, drank, broke, thought, show–ed*'],
        ['{D2}', 'quá khứ phân từ<br><span lang="en">verb past participle</span>', 'động từ', '*flow–ed, work–ed, creat(e)–ed, drunk, broken, thought, show–n*'],
        ['{er1}', 'so sánh hơn<br><span lang="en">comparative</span>', 'tính từ, trạng từ', '*small–er, saf(e)–er, thinn–er, long–er, fast–er, hard–er*'],
        ['{est1}', 'so sánh nhất<br><span lang="en">superlative</span>', 'tính từ, trạng từ', '*small–est, saf(e)–est, thinn–est, long–est, fast–est, hard–est*'],
      ] }),
      tip('Nhớ dãy số **2 – 4 – 2**: danh từ 2 đuôi ({S1}, {S2}), động từ 4 đuôi ({S3}, {ing1}, {D1}, {D2}), tính từ và trạng từ 2 đuôi ({er1}, {est1}). Con số nhỏ dưới ký hiệu dùng để phân biệt các đuôi viết giống nhau: *–s* có tới ba loại.', 'Mẹo nhớ tám đuôi'),
      p('Note that *drank, broke, thought, drunk* have no visible *–ed*. They still contain {D1} or {D2}; section 4 on allomorphs explains how.', 'Để ý: *drank, broke, thought, drunk* không có *–ed* nào nhìn thấy được, nhưng vẫn chứa {D1} hoặc {D2}. Mục 4 về tha hình vị sẽ giải thích vì sao.'),
      h3('b', 'Derivational affixes: they make new words', 'Phụ tố phái sinh: tạo từ mới', '13'),
      q('‘which may be prefixes or suffixes in English, have a lexical function; they create new words out of existing words or morphemes by their addition’', 'Jackson (1980: 53)', 'Trong tiếng Anh có thể là tiền tố hoặc hậu tố, giữ chức năng từ vựng; chúng tạo từ mới từ những từ hay hình vị có sẵn bằng cách thêm vào.'),
      cards([
        { ic: 'repeat', en: 'Class-changing', vi: 'Làm đổi từ loại', body: ['The new word belongs to another word class: noun *nation* → adjective *national*.', 'Từ mới thuộc từ loại khác: danh từ *nation* ‘quốc gia’ → tính từ *national* ‘thuộc quốc gia’.'], tiles: ['nation:b -al:d'] },
        { ic: 'layers', en: 'Class-maintaining', vi: 'Giữ nguyên từ loại', body: ['The word class stays the same. Derivational **prefixes** are usually of this kind.', 'Từ loại không đổi. **Tiền tố** phái sinh thường thuộc nhóm này.'], tiles: ['re-:p mark:b', 'dis-:p en-:p throne:b', 'un-:p refin(e):b -ed:d'] },
      ], { min: 300 }),

      h('3.5', 'The order of morphemes in a word', 'Trật tự hình vị trong từ', '13–14'),
      ul(
        ['A word does not usually have more than one prefix, and English prefixes are **always derivational**.', 'Một từ thường không có quá một tiền tố, và tiền tố tiếng Anh **luôn là phái sinh**.'],
        ['A word may have several derivational suffixes. After one of them you can sometimes add another, and very often an inflectional suffix.', 'Một từ có thể có nhiều hậu tố phái sinh. Sau hậu tố phái sinh đôi khi còn thêm được hậu tố phái sinh nữa, và rất thường thêm được hậu tố biến tố.'],
        ['A word has **at most one** inflectional suffix, and it **always comes last**.', 'Một từ có **tối đa một** hậu tố biến tố, và nó **luôn đứng cuối cùng**.'],
      ),
      eq('[[derivational_prefix:p base:b derivational_suffix(es):d inflectional_suffix:i]]', 'tiền tố phái sinh – căn tố – (các) hậu tố phái sinh – hậu tố biến tố'),
      p('Bases are central, affixes are peripheral. In English affixes are almost always bound, and bases are nearly always free.', 'Căn tố ở trung tâm, phụ tố ở ngoài rìa. Trong tiếng Anh, phụ tố hầu như luôn phụ thuộc, còn căn tố gần như luôn tự do.'),
      w('order', { words: [
        { w: 'denationalization', t: 'de-:p nation:b -al:d -iz:d -ation:d', vi: '‘sự tư nhân hoá, sự bỏ quốc hữu hoá’: *nation* (n) → *national* (adj) → *nationalize* (v) → *denationalize* (v) → *denationalization* (n).' },
        { w: 'friendships', t: 'friend:b -ship:d -s:i', vi: '*–s* là biến tố nên đứng cuối cùng, sau hậu tố phái sinh *–ship*.' },
        { w: 'undesirability', t: 'un-:p desir:b -abil:d -ity:d', vi: '‘tính không đáng mong muốn’. *–able* đứng trước *–ity* nên biến thành *–abil–*.' },
        { w: 'modernizers', t: 'modern:b -iz:d -er:d -s:i', vi: '‘những người hiện đại hoá’: *modern* (adj) → *modernize* (v) → *modernizer* (n) → số nhiều.' },
        { w: 'ungentlemanliness', t: 'un-:p gentle:b man:b -li:d -ness:d', vi: '‘sự thiếu lịch lãm’. Từ này có hai căn tố đứng cạnh nhau.' },
      ] }),
      sum(
        ['Free morphemes stand alone; bound morphemes must attach to something.', 'Hình vị tự do đứng một mình được; hình vị phụ thuộc phải gắn vào hình vị khác.'],
        ['The base carries the principal meaning; affixes gather round it.', 'Căn tố mang nghĩa chính; phụ tố bám quanh nó.'],
        ['English has exactly eight inflectional suffixes. Every other affix is derivational.', 'Tiếng Anh có đúng tám hậu tố biến tố. Mọi phụ tố còn lại đều là phái sinh.'],
        ['Order: derivational prefix – base – derivational suffix(es) – inflectional suffix.', 'Trật tự: tiền tố phái sinh – căn tố – hậu tố phái sinh – hậu tố biến tố.'],
      ),
    ],
  });

  /* =============== §4 =============== */
  const TYPES = ['Thêm', 'Thay', 'Đổi hẳn', 'Zero'];
  page({
    id: 'u1-4', nav: '4. Tha hình vị', short: 'Unit 1, mục 4', en: 'Variations of morphemes: allomorphs', vi: 'Các biến thể của hình vị: tha hình vị', pg: '14–16',
    blocks: [
      lead('One morpheme can come in several shapes. Each shape is an allomorph.', 'Một hình vị có thể có nhiều hình dạng. Mỗi hình dạng là một tha hình vị.'),
      tip('Cùng một người, đi học mặc đồng phục, đi bơi mặc đồ bơi, đi ngủ mặc pijama. Người đó là **hình vị**, mỗi bộ đồ là một **tha hình vị**, và hoàn cảnh quyết định bộ nào được mặc.', 'Hình dung nhanh'),
      h('4.1', 'Definition', 'Định nghĩa', '14'),
      p('An allomorph is ‘any of the different forms of a morpheme’ (Richards, Platt & Weber, 1987: 9). Take the noun plural morpheme {S1}. It is written *–(e)s*, but it is pronounced in three ways.', 'Tha hình vị là ‘bất kỳ dạng nào trong các dạng khác nhau của một hình vị’ (Richards, Platt & Weber, 1987: 9). Lấy hình vị số nhiều {S1} làm ví dụ. Nó viết là *–(e)s* nhưng có ba cách đọc.'),
      cards([
        { en: '/–s/', body: '*cat* {/kæt/} → *cats* {/kæts/}<br>Chỉ xuất hiện sau phụ âm vô thanh {/p, t, k, f, θ/}.' },
        { en: '/–z/', body: '*dog* {/dɒɡ/} → *dogs* {/dɒɡz/}<br>Xuất hiện sau âm hữu thanh: mọi nguyên âm và mọi phụ âm hữu thanh trừ {/z, ʒ, dʒ/}.' },
        { en: '/–ɪz/', body: '*box* {/bɒks/} → *boxes* {/ˈbɒksɪz/}<br>Chỉ xuất hiện sau âm xuýt (*sibilants*), gồm bốn phụ âm xát có rãnh lưỡi (*groove fricatives*) {/s, z, ʃ, ʒ/} và hai phụ âm tắc xát (*affricates*) {/tʃ, dʒ/}.' },
      ], { min: 230 }),
      p('Why are these three *one* morpheme and not three? Because they pass two tests.', 'Vì sao ba âm này là **một** hình vị chứ không phải ba? Vì chúng qua được hai phép thử.'),
      cards([
        { ic: 'puzzle', en: 'Complementary distribution', vi: 'Phân bố bổ sung', body: ['Where one of them occurs, the others never do. Their territories do not overlap.', 'Nơi dạng này xuất hiện thì hai dạng kia không bao giờ xuất hiện. Lãnh thổ của chúng không chồng lên nhau.'] },
        { ic: 'link-2', en: 'Same meaning', vi: 'Cùng một nghĩa', body: ['All three mean ‘more than one’. The shared meaning may be lexical or grammatical.', 'Cả ba đều nghĩa là ‘nhiều hơn một’. Nghĩa chung này có thể là nghĩa từ vựng hoặc nghĩa ngữ pháp.'] },
      ], { min: 300 }),
      p('So an allomorph is a **variant of a morpheme that occurs in a definable environment**, and a morpheme is a **group of allomorphs** that share a meaning and divide the environments among themselves. The author calls this pair of concepts one of the most basic in descriptive linguistics.', 'Vậy tha hình vị là **biến thể của một hình vị, xuất hiện trong một môi trường xác định được**, còn hình vị là **nhóm các tha hình vị** có chung nghĩa và chia nhau môi trường xuất hiện. Tác giả coi cặp khái niệm này thuộc loại cơ bản nhất của ngôn ngữ học miêu tả.'),
      w('allo', { start: 'S' }),
      tip('Năm âm vô thanh đứng trước {/–s/}: **p, t, k, f, θ**. Nhớ câu “**P**opcorn **T**ặng **K**èm **Ph**im **Th**ái”. <br>Sáu âm xuýt đứng trước {/–ɪz/}: mỗi âm một từ, *bu**s**, bu**zz**, bu**sh**, bei**ge**, bat**ch**, ba**dge***. Còn lại đều là {/–z/}.', 'Mẹo nhớ ba cách đọc'),

      h('4.2', 'What selects an allomorph?', 'Yếu tố nào quyết định chọn tha hình vị?', '14–15'),
      tb({ head: ['', 'Phonologically conditioned · điều kiện âm vị', 'Morphologically conditioned · điều kiện hình vị'], cls: 'lay', rows: [
        [nm('What decides?', 'ai quyết định?'), 'Âm đứng ngay trước', 'Chính hình vị (từ) đi kèm'],
        [nm('Predictable?', 'đoán trước được không?'), 'Được, nếu biết quy tắc âm', 'Không, phải học thuộc theo từng từ'],
        [nm('Examples', 'ví dụ'), '*cat–s* {/–s/}, *dog–s* {/–z/}, *box–es* {/–ɪz/}', '*ox* → *oxen* {/ˈɒksən/}: {/–ən/} chỉ đi với *ox*'],
      ] }),
      html(`<div class="cond">${[
        ['cat', 'kæt', 't', 'âm vô thanh', '–s', 'cats', 'kæts', 0],
        ['dog', 'dɒɡ', 'ɡ', 'âm hữu thanh', '–z', 'dogs', 'dɒɡz', 0],
        ['box', 'bɒks', 's', 'âm xuýt', '–ɪz', 'boxes', 'ˈbɒksɪz', 0],
        ['ox', 'ɒks', 's', 'cũng là âm xuýt, nhưng…', '–ən', 'oxen', 'ˈɒksən', 1],
      ].map((x) => `<div class="cnd ${x[7] ? 'odd' : ''}"><span lang="en"><b>${x[0]}</b> <span class="ipa">/${x[1]}/</span></span><span class="cnk"><b class="ipa">/${x[2]}/</b> ${x[3]}</span><b class="ipa cna">/${x[4]}/</b><span lang="en"><b>${x[5]}</b> <span class="ipa">/${x[6]}/</span></span></div>`).join('')}</div>`),
      p('*Ox* ends in a sibilant, so the sound rule predicts {*}*oxes*. English says *oxen* instead. No feature of sound explains it; the choice is tied to this particular word. That is **morphological** conditioning.', '*Ox* kết thúc bằng âm xuýt, theo quy tắc âm thì phải là {*}*oxes*. Nhưng tiếng Anh nói *oxen*. Không đặc điểm âm thanh nào giải thích được; lựa chọn này gắn với riêng từ đó. Đấy là **điều kiện hình vị**.'),
      p('Listing every allomorph each time would be clumsy, so one symbol in **braces { }** stands for the morpheme and all its shapes. {S1} means ‘the noun plural morpheme in whatever form it takes’. The symbol says nothing direct about pronunciation.', 'Mỗi lần nhắc lại liệt kê hết các tha hình vị thì rất cồng kềnh, nên người ta dùng một ký hiệu trong **ngoặc nhọn { }** để gọi chung hình vị và mọi hình dạng của nó. {S1} nghĩa là ‘hình vị số nhiều của danh từ, dù nó mang hình dạng nào’. Ký hiệu này không trực tiếp cho biết cách phát âm.'),

      h('4.3', 'Five types of allomorphs', 'Năm kiểu tha hình vị', '15–16'),
      p('The types answer one question: what happens to the word when the meaning changes?', 'Năm kiểu này trả lời một câu hỏi: khi nghĩa thay đổi thì hình thức của từ bị làm gì?'),
      cards([
        { ic: 'plus', en: 'Additive', vi: 'Thêm vào', body: ['Something is **added**. The regular past tense adds *–ed*, pronounced {/–t/}, {/–d/} or {/–ɪd/}.', '**Thêm** một phần. Quá khứ có quy tắc thêm *–ed*, đọc là {/–t/}, {/–d/} hoặc {/–ɪd/}.'], ex: '*ask* {/ɑːsk/} + {/–t/} · *live* {/lɪv/} + {/–d/} · *need* {/niːd/} + {/–ɪd/}' },
        { ic: 'replace', en: 'Replacive', vi: 'Thay thế', body: ['One sound is **replaced** by another to signal the new meaning.', '**Thay** một âm bằng âm khác để báo nghĩa mới.'], ex: '*drink* → *drank*: {/dræŋk/} = {/drɪŋk/} + {/ɪ → æ/}' },
        { ic: 'minus', en: 'Subtractive', vi: 'Bớt đi', body: ['Something is **deleted**. In a Russian noun, final *–a* is dropped to mark the plural possessive (genitive).', '**Bớt** một phần. Trong một danh từ tiếng Nga, *–a* cuối bị bỏ để báo sở hữu cách số nhiều.'], ex: 'гора *gora* ‘núi’ → гор *gor* ‘của những ngọn núi’' },
        { ic: 'shuffle', en: 'Suppletive', vi: 'Đổi hẳn', body: ['The whole shape **changes completely**.', '**Đổi hẳn** sang một hình dạng khác.'], ex: '*go* + {D1} = *went* · *be* + {S3} = *is* · *bad* + {er1} = *worse* · *good* + {est1} = *best*' },
        { ic: 'circle-slash', en: 'Zero', vi: 'Không đổi', body: ['The meaning changes but the form shows **no change** at all.', 'Nghĩa đổi nhưng hình thức **không đổi** chút nào.'], ex: '*hurt* + {D1} = *hurt* (Yesterday he *hurt* his knee.)' },
      ], { min: 250 }),
      tip('**Thêm – Thay – Bớt – Đổi hẳn – Đứng yên.** Hãy tưởng tượng đang sửa một cái áo: may thêm túi, thay cúc, cắt bớt tay, mua hẳn áo mới, hoặc để nguyên mà mặc.', 'Mẹo nhớ năm kiểu'),
      fix('**Trang 14 và 15**: sách in “*box* → *box* {/ˈbɒksɪz/}”; đúng ra là *box* → *boxes*. **Trang 14**: câu nói tầm quan trọng của khái niệm này “can hardly be *underestimated*” phải hiểu là “hardly be *overestimated*” (đánh giá cao mấy cũng không quá). **Trang 16**: ví dụ tiếng Nga in là “*zopa*”, nhiều khả năng do đọc nhầm chữ Kirin гора (*gora* ‘núi’), số nhiều sở hữu cách là гор (*gor*); trang này dùng từ đó. Nhiều sách ngày nay phân tích trường hợp tiếng Nga này là **đuôi zero**, vì *–a* vốn là đuôi biến cách của số ít.', '14–16'),

      ex({ id: 'q', title: 'Kiểm tra nhanh', own: 'câu hỏi thêm, ngoài sách', type: 'choice', opts: TYPES, cols: 2, en: 'Which type of allomorph does the second form contain?', vi: 'Dạng thứ hai chứa kiểu tha hình vị nào?',
        items: [
          { q: '*foot* → *feet*', a: 1, w: 'Thay nguyên âm ở giữa từ: {/fʊt/} → {/fiːt/}, tức là {/ʊ → iː/}. Không có đuôi nào được thêm vào.' },
          { q: '*wash* → *washed*', a: 0, w: 'Giữ nguyên *wash* rồi thêm {/–t/} vào sau: {/wɒʃ/} + {/–t/} = {/wɒʃt/}. Đuôi *–ed* đọc là {/t/} vì đứng sau âm vô thanh {/ʃ/}.' },
          { q: '*sheep* → *sheep* (số nhiều)', a: 3, w: 'Hình thức không đổi mà nghĩa đã là số nhiều: tha hình vị zero của {S1}.' },
          { q: '*good* → *better*', a: 2, w: '*better* không có chút hình dạng nào của *good*: đổi hẳn (suppletive).' },
          { q: '*sing* → *sang*', a: 1, w: 'Thay {/ɪ/} bằng {/æ/} ở giữa từ, giống *drink – drank* ‘uống’. Phụ âm hai bên giữ nguyên.' },
          { q: '*cut* → *cut* (quá khứ)', a: 3, w: 'Hình thức không đổi mà nghĩa đã là quá khứ, giống *hurt* ‘làm đau’: tha hình vị zero của {D1}.' },
        ] }),
      sum(
        ['Allomorphs are the different forms of one morpheme: same meaning, complementary distribution.', 'Tha hình vị là các dạng khác nhau của một hình vị: cùng nghĩa, phân bố bổ sung.'],
        ['Phonological conditioning depends on the neighbouring sound; morphological conditioning depends on the particular word.', 'Điều kiện âm vị dựa vào âm bên cạnh; điều kiện hình vị dựa vào chính từ đi kèm.'],
        ['Five types: additive, replacive, subtractive, suppletive, zero.', 'Năm kiểu: thêm, thay, bớt, đổi hẳn, zero.'],
        ['Braces { } name a morpheme together with all its allomorphs.', 'Ngoặc nhọn { } gọi tên một hình vị cùng mọi tha hình vị của nó.'],
      ),
    ],
  });
})();
