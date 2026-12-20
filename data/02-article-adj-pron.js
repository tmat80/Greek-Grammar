/* Part I — Article, adjectives, pronouns */

S('art', 'Nouns', 'The article: regular uses', 'The article conceptualizes: it turns almost anything into a noun and marks what the author wants identified. It can also stand in for a pronoun.');

C('art', {g:'As a pronoun', n:'Article as Personal Pronoun', c:1,
 d:'The article stands alone for a third-person pronoun, almost always in the nominative with μέν or δέ.',
 k:'ὁ δέ / οἱ δέ / ἡ δέ at the head of a clause: "but he / they / she".',
 x:[['Matt 15:26–27','ὁ δὲ ἀποκριθεὶς εἶπεν … ἡ δὲ εἶπεν','ὁ δὲ','but he answered … and she said'],
    ['Luke 5:33','οἱ δὲ εἶπαν πρὸς αὐτόν','οἱ δὲ','and they said to him']]});

C('art', {g:'As a pronoun', n:'Article as Relative Pronoun', c:1,
 d:'The article followed by a modifier (prepositional phrase, genitive, adverb) after a noun functions like "who/which".',
 k:'Noun + article + modifier: translate the article "who is / which is".',
 x:[['Matt 6:9','Πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς','ὁ','our Father, who is in heaven'],
    ['Acts 15:1','τῷ ἔθει τῷ Μωϋσέως','τῷ Μωϋσέως','according to the custom which is from Moses']]});

C('art', {g:'As a pronoun', n:'Article as Possessive Pronoun',
 d:'Where ownership is obvious (body parts, family, possessions), the article alone carries the sense "his / her / your".',
 k:'Translate the article as a possessive pronoun.',
 x:[['Eph 5:25','οἱ ἄνδρες, ἀγαπᾶτε τὰς γυναῖκας','τὰς','husbands, love your wives'],
    ['Rom 7:25','τῷ μὲν νοῒ δουλεύω νόμῳ θεοῦ, τῇ δὲ σαρκὶ νόμῳ ἁμαρτίας','τῷ μὲν νοῒ','with my mind I serve the law of God, but with my flesh the law of sin']]});

C('art', {g:'Individualizing', n:'Simple Identification', c:1,
 d:'The article simply distinguishes one item from others, with no deeper nuance. Use only when nothing more specific fits.',
 k:'Definite, but not because of a previous mention, pointing, uniqueness or fame.',
 x:[['Acts 10:9','ἀνέβη Πέτρος ἐπὶ τὸ δῶμα προσεύξασθαι','τὸ δῶμα','Peter went up on the roof to pray'],
    ['Luke 4:20','πτύξας τὸ βιβλίον ἀποδοὺς τῷ ὑπηρέτῃ ἐκάθισεν','τῷ ὑπηρέτῃ','he rolled up the scroll, gave it back to the attendant and sat down']]});

C('art', {g:'Individualizing', n:'Anaphoric Article', a:'previous reference', c:1,
 d:'The article points back to something already mentioned.',
 k:'Translate "the … (just mentioned)"; look for an earlier anarthrous mention.',
 x:[['John 4:40, 43','ἔμεινεν ἐκεῖ δύο ἡμέρας … μετὰ δὲ τὰς δύο ἡμέρας','τὰς δύο ἡμέρας','he stayed there two days … after the two days'],
    ['Jas 2:14','ἐὰν πίστιν λέγῃ τις ἔχειν … μὴ δύναται ἡ πίστις σῶσαι αὐτόν;','ἡ πίστις','if someone says he has faith … can that faith save him?']]});

C('art', {g:'Individualizing', n:'Deictic Article', a:'“pointing” article',
 d:'The article points to something present at the moment of speaking, almost like a demonstrative.',
 k:'Translate "this" or "that"; the object is in view.',
 x:[['John 19:5','ἰδοὺ ὁ ἄνθρωπος','ὁ ἄνθρωπος','behold the man!'],
    ['Matt 14:15','ἔρημός ἐστιν ὁ τόπος','ὁ τόπος','this place is desolate']]});

C('art', {g:'Individualizing', n:'Par Excellence Article', c:1,
 d:'The article marks the best (or worst) in its class — the one that stands above all others.',
 k:'Translate "the one and only great …"; the class has many members, but this one is the outstanding representative.',
 x:[['John 1:21','ὁ προφήτης εἶ σύ;','ὁ προφήτης','Are you the Prophet?','The prophet of Deut 18:15.'],
    ['1 Cor 3:13','ἡ γὰρ ἡμέρα δηλώσει','ἡ … ἡμέρα','for the Day will disclose it']]});

C('art', {g:'Individualizing', n:'Monadic Article', a:'“one of a kind”, unique', c:1,
 d:'The article marks something that is unique — the only one there is.',
 k:'There is only one in existence: the sun, the devil, the Lamb of God.',
 x:[['Mark 13:24','ὁ ἥλιος σκοτισθήσεται, καὶ ἡ σελήνη οὐ δώσει τὸ φέγγος αὐτῆς','ὁ ἥλιος','the sun will be darkened, and the moon will not give its light'],
    ['John 1:29','ἴδε ὁ ἀμνὸς τοῦ θεοῦ','ὁ ἀμνὸς','behold the Lamb of God']]});

C('art', {g:'Individualizing', n:'Well-Known Article', a:'“celebrity” article', c:1,
 d:'The article marks something familiar to the readers, though not by previous mention and not as unique.',
 k:'"The well-known …"; the readers know it from outside the text.',
 x:[['Jas 1:1','ταῖς δώδεκα φυλαῖς ταῖς ἐν τῇ διασπορᾷ','ταῖς δώδεκα φυλαῖς','to the twelve tribes in the dispersion'],
    ['Gal 4:22','δύο υἱοὺς ἔσχεν, ἕνα ἐκ τῆς παιδίσκης καὶ ἕνα ἐκ τῆς ἐλευθέρας','τῆς παιδίσκης','he had two sons, one by the slave woman and one by the free woman']]});

C('art', {g:'Individualizing', n:'Abstract Article', a:'the article with abstract nouns', c:1,
 d:'Abstract nouns (love, truth, sin) often take the article in Greek where English omits it.',
 k:'The noun is a quality or concept; usually leave the article untranslated.',
 x:[['John 4:22','ἡ σωτηρία ἐκ τῶν Ἰουδαίων ἐστίν','ἡ σωτηρία','salvation is from the Jews'],
    ['Rom 12:9','ἡ ἀγάπη ἀνυπόκριτος','ἡ ἀγάπη','let love be genuine']]});

C('art', {g:'Generic', n:'Generic Article', a:'categorical article', c:1,
 d:'The article marks a whole class rather than an individual: it categorizes rather than identifies.',
 k:'Supply "as a class"; the statement is true of every member.',
 x:[['Luke 10:7','ἄξιος γὰρ ὁ ἐργάτης τοῦ μισθοῦ αὐτοῦ','ὁ ἐργάτης','the worker (any worker) deserves his wages'],
    ['Matt 18:17','ἔστω σοι ὥσπερ ὁ ἐθνικὸς καὶ ὁ τελώνης','ὁ ἐθνικὸς','let him be to you as a Gentile and a tax collector']]});

C('art', {g:'Substantiver', n:'Article as Substantiver', c:1,
 d:'The article turns another part of speech (adverb, adjective, participle, infinitive, genitive phrase, prepositional phrase, clause) into a noun.',
 k:'Article + non-noun: translate "the one who / the things that / the …".',
 x:[['Col 3:2','τὰ ἄνω φρονεῖτε, μὴ τὰ ἐπὶ τῆς γῆς','τὰ ἄνω','set your minds on the things above, not on things on the earth','With an adverb / prepositional phrase.'],
    ['Matt 5:5','μακάριοι οἱ πραεῖς','οἱ πραεῖς','blessed are the meek','With an adjective.'],
    ['Phil 1:21','ἐμοὶ γὰρ τὸ ζῆν Χριστὸς καὶ τὸ ἀποθανεῖν κέρδος','τὸ ζῆν','for me, to live is Christ and to die is gain','With an infinitive.'],
    ['Eph 4:9','τὸ δὲ ἀνέβη τί ἐστιν','τὸ δὲ ἀνέβη','now this "he ascended" — what does it mean?','With a quoted statement.']]});

C('art', {g:'Function marker', n:'Article as Function Marker', c:1,
 d:'The article marks grammatical structure: adjectival position, a genitive phrase, an indeclinable noun’s case, the subject over the predicate, etc.',
 k:'The article’s job is grammatical, not semantic: ask what it lets you see about the syntax.',
 x:[['Matt 12:8','κύριος γάρ ἐστιν τοῦ σαββάτου ὁ υἱὸς τοῦ ἀνθρώπου','ὁ υἱὸς','for the Son of Man is lord of the Sabbath','Marks the subject.'],
    ['Luke 1:68','εὐλογητὸς κύριος ὁ θεὸς τοῦ Ἰσραήλ','τοῦ Ἰσραήλ','blessed be the Lord God of Israel','Shows the case of an indeclinable name.']]});

S('art2', 'Nouns', 'The article: absence & special rules', 'An anarthrous noun can still be definite. Ask whether it is indefinite, qualitative or definite — and then apply Colwell’s construction and the Granville Sharp rule where they belong.');

C('art2', {g:'Absence of the article', n:'Indefinite (anarthrous)', c:1,
 d:'The anarthrous noun refers to one member of a class without identifying which.',
 k:'Translate with "a / an".',
 x:[['John 4:7','ἔρχεται γυνὴ ἐκ τῆς Σαμαρείας','γυνὴ','a woman of Samaria came'],
    ['Luke 18:2','κριτής τις ἦν ἔν τινι πόλει','κριτής','there was a judge in a certain city']]});

C('art2', {g:'Absence of the article', n:'Qualitative (anarthrous)', c:1,
 d:'The anarthrous noun stresses quality, nature or essence rather than identity or membership.',
 k:'Ask "what kind?" rather than "which one?"',
 x:[['1 John 4:8','ὁ θεὸς ἀγάπη ἐστίν','ἀγάπη','God is love'],
    ['Heb 1:2','ἐλάλησεν ἡμῖν ἐν υἱῷ','υἱῷ','he has spoken to us in [one who is] Son','Son-quality is the point, not identity.']]});

C('art2', {g:'Definite without the article', n:'Proper Names', c:1,
 d:'Proper names are definite with or without the article.',
 k:'It is a name; it is definite regardless.',
 x:[['Rom 1:1','Παῦλος δοῦλος Χριστοῦ Ἰησοῦ','Χριστοῦ Ἰησοῦ','Paul, a slave of Christ Jesus']]});

C('art2', {g:'Definite without the article', n:'Object of a Preposition', c:1,
 d:'A noun after a preposition need not have the article to be definite.',
 k:'Anarthrous noun in a prepositional phrase but plainly definite.',
 x:[['John 1:1','ἐν ἀρχῇ ἦν ὁ λόγος','ἀρχῇ','in the beginning was the Word'],
    ['Rom 1:4','ἐξ ἀναστάσεως νεκρῶν','ἀναστάσεως','by the resurrection of the dead']]});

C('art2', {g:'Definite without the article', n:'With Ordinal Numbers', c:1,
 d:'Ordinal numbers make their noun definite.',
 k:'"The third …", "the first …".',
 x:[['Mark 15:25','ἦν ὥρα τρίτη','ὥρα τρίτη','it was the third hour']]});

C('art2', {g:'Definite without the article', n:'Predicate Nominative (definite)', c:1,
 d:'An anarthrous predicate nominative placed before the verb may still be definite (Colwell’s construction).',
 k:'Pre-verbal anarthrous predicate nominative; context shows it is definite.',
 x:[['John 1:49','σὺ βασιλεὺς εἶ τοῦ Ἰσραήλ','βασιλεὺς','you are the King of Israel']]});

C('art2', {g:'Definite without the article', n:'Complement in Object-Complement Construction', c:1,
 d:'An anarthrous complement can be definite, especially when it precedes the object.',
 k:'Object-complement double accusative; the complement lacks the article but is definite.',
 x:[['John 5:18','πατέρα ἴδιον ἔλεγεν τὸν θεόν','πατέρα ἴδιον','he was calling God his own Father']]});

C('art2', {g:'Definite without the article', n:'Monadic Nouns', c:1,
 d:'One-of-a-kind nouns are definite without the article.',
 k:'There is only one: sun, earth, devil, Son of God.',
 x:[['Luke 21:25','ἔσονται σημεῖα ἐν ἡλίῳ καὶ σελήνῃ','ἡλίῳ','there will be signs in the sun and moon'],
    ['Luke 1:35','κληθήσεται υἱὸς θεοῦ','υἱὸς θεοῦ','he will be called the Son of God']]});

C('art2', {g:'Definite without the article', n:'Abstract Nouns (anarthrous)', c:1,
 d:'Abstract nouns are frequently anarthrous, yet definite in sense.',
 k:'A quality or concept noun, used without the article.',
 x:[['Luke 19:9','σήμερον σωτηρία τῷ οἴκῳ τούτῳ ἐγένετο','σωτηρία','today salvation has come to this house'],
    ['Eph 2:5','χάριτί ἐστε σεσῳσμένοι','χάριτί','by grace you have been saved']]});

C('art2', {g:'Definite without the article', n:'Genitive Construction (Apollonius’ Corollary)', c:1,
 d:'When a head noun and its genitive are both anarthrous, they usually share the same semantic value — most often both definite.',
 k:'Anarthrous noun + anarthrous genitive: both are normally definite.',
 x:[['Matt 3:16','εἶδεν πνεῦμα θεοῦ καταβαῖνον','πνεῦμα θεοῦ','he saw the Spirit of God descending'],
    ['Rom 1:18','ἀποκαλύπτεται ὀργὴ θεοῦ','ὀργὴ θεοῦ','the wrath of God is revealed']]});

C('art2', {g:'Definite without the article', n:'With a Pronominal Adjective', c:1,
 d:'Nouns with πᾶς, ὅλος and similar words are definite without the article.',
 k:'πᾶς / ὅλος + anarthrous noun.',
 x:[['Luke 5:5','διʼ ὅλης νυκτὸς κοπιάσαντες','ὅλης νυκτὸς','having worked all night'],
    ['Matt 3:15','πληρῶσαι πᾶσαν δικαιοσύνην','πᾶσαν δικαιοσύνην','to fulfill all righteousness']]});

C('art2', {g:'Definite without the article', n:'Generic Nouns (anarthrous)', c:1,
 d:'An anarthrous noun can refer to a whole class.',
 k:'"As a class", with no article.',
 x:[['1 Tim 2:11','γυνὴ ἐν ἡσυχίᾳ μανθανέτω','γυνὴ','let a woman (women as a class) learn quietly'],
    ['1 Cor 11:7','ἡ γυνὴ δόξα ἀνδρός ἐστιν','ἀνδρός','the woman is the glory of man']]});

C('art2', {g:'Colwell’s construction', n:'Colwell’s Rule: Definite PN', c:1,
 d:'A definite predicate nominative placed before the verb usually lacks the article. The construction does not prove definiteness, but it allows it.',
 k:'Anarthrous pre-verbal PN that context marks as definite.',
 x:[['Matt 27:42','βασιλεὺς Ἰσραήλ ἐστιν','βασιλεὺς Ἰσραήλ','he is the King of Israel']]});

C('art2', {g:'Colwell’s construction', n:'Colwell’s Construction: Qualitative PN', c:1,
 d:'Most anarthrous pre-verbal predicate nominatives are qualitative: they say what kind of thing the subject is.',
 k:'Pre-verbal anarthrous PN stressing nature.',
 x:[['John 1:14','ὁ λόγος σὰρξ ἐγένετο','σὰρξ','the Word became flesh'],
    ['John 1:1','θεὸς ἦν ὁ λόγος','θεὸς','the Word was God','Wallace: qualitative — the Word has all the attributes of God, yet is distinct from the Father.']]});

C('art2', {g:'Colwell’s construction', n:'Colwell’s Construction: Indefinite PN',
 d:'Occasionally an anarthrous pre-verbal predicate nominative is indefinite.',
 k:'Pre-verbal anarthrous PN best translated with "a".',
 x:[['John 4:19','θεωρῶ ὅτι προφήτης εἶ σύ','προφήτης','I see that you are a prophet']]});

C('art2', {g:'Granville Sharp rule', n:'Granville Sharp Rule (TSKS, personal singular)', c:1,
 d:'Article–noun–καί–noun (TSKS) where both nouns are personal, singular and not proper names: both refer to the same person.',
 k:'One article governs two personal singular common nouns joined by καί.',
 x:[['Titus 2:13','τοῦ μεγάλου θεοῦ καὶ σωτῆρος ἡμῶν Ἰησοῦ Χριστοῦ','τοῦ μεγάλου θεοῦ καὶ σωτῆρος','of our great God and Savior, Jesus Christ'],
    ['2 Pet 1:1','τοῦ θεοῦ ἡμῶν καὶ σωτῆρος Ἰησοῦ Χριστοῦ','τοῦ θεοῦ ἡμῶν καὶ σωτῆρος','of our God and Savior, Jesus Christ'],
    ['Mark 6:3','οὐχ οὗτός ἐστιν ὁ τέκτων, ὁ υἱὸς τῆς Μαρίας','ὁ τέκτων, ὁ υἱὸς','is this not the carpenter, the son of Mary?']]});

C('art2', {g:'Granville Sharp rule', n:'TSKS Plural Personal Construction', c:1,
 d:'With plural personal nouns the rule does not require identity: the groups may be distinct-but-united, overlapping, one a subset of the other, or identical.',
 k:'One article over two plural personal nouns: decide among the five possible relations from context.',
 x:[['Matt 3:7','τῶν Φαρισαίων καὶ Σαδδουκαίων','τῶν Φαρισαίων καὶ Σαδδουκαίων','the Pharisees and Sadducees','Distinct groups, united here.'],
    ['Eph 4:11','τοὺς δὲ ποιμένας καὶ διδασκάλους','τοὺς δὲ ποιμένας καὶ διδασκάλους','and some as pastors and teachers','Wallace: first group a subset of the second (all pastors teach).']]});

C('art2', {g:'Granville Sharp rule', n:'TSKS Impersonal Construction', c:1,
 d:'With impersonal nouns (things, places, ideas) one article links them conceptually but rarely makes them identical.',
 k:'One article over two impersonal nouns: unity of thought, not identity.',
 x:[['Acts 2:23','τῇ ὡρισμένῃ βουλῇ καὶ προγνώσει τοῦ θεοῦ','τῇ ὡρισμένῃ βουλῇ καὶ προγνώσει','by the determined plan and foreknowledge of God'],
    ['Eph 3:18','τὸ πλάτος καὶ μῆκος καὶ ὕψος καὶ βάθος','τὸ πλάτος καὶ μῆκος','the breadth and length and height and depth']]});

S('adj', 'Nouns', 'Adjectives', 'Three questions: is it working as an adjective at all? which degree (positive, comparative, superlative) is it — and is it used in its normal sense? and is it attributive or predicate?');

C('adj', {g:'Non-adjectival uses', n:'Adverbial Use of the Adjective',
 d:'An adjective (often neuter accusative) modifies a verb like an adverb.',
 k:'Translate with an -ly or adverbial phrase.',
 x:[['John 1:41','εὑρίσκει οὗτος πρῶτον τὸν ἀδελφὸν τὸν ἴδιον Σίμωνα','πρῶτον','he first found his own brother Simon'],
    ['Phil 3:1','τὸ λοιπόν, ἀδελφοί μου, χαίρετε ἐν κυρίῳ','τὸ λοιπόν','finally, my brothers, rejoice in the Lord']]});

C('adj', {g:'Non-adjectival uses', n:'Substantival Use of the Adjective', c:1, a:'independent use',
 d:'The adjective functions as a noun, usually with the article.',
 k:'No noun for it to modify: supply "one / thing / people".',
 x:[['Matt 6:13','ῥῦσαι ἡμᾶς ἀπὸ τοῦ πονηροῦ','τοῦ πονηροῦ','deliver us from the evil one'],
    ['Acts 2:33','τῇ δεξιᾷ οὖν τοῦ θεοῦ ὑψωθείς','τῇ δεξιᾷ','exalted to the right hand of God']]});

C('adj', {g:'Positive', n:'Positive: Normal Usage', c:1,
 d:'A positive adjective simply describes a quality, with no comparison.',
 k:'Holy, righteous, good — no "-er" or "-est" idea.',
 x:[['Rom 7:12','ἡ ἐντολὴ ἁγία καὶ δικαία καὶ ἀγαθή','ἁγία','the commandment is holy and righteous and good']]});

C('adj', {g:'Positive', n:'Positive for Comparative',
 d:'A positive form is used where a comparison is meant.',
 k:'Positive form, but context compares two things ("better … than").',
 x:[['Matt 18:8','καλόν σοί ἐστιν εἰσελθεῖν εἰς τὴν ζωὴν κυλλὸν ἢ χωλόν','καλόν','it is better for you to enter life crippled or lame']]});

C('adj', {g:'Positive', n:'Positive for Superlative',
 d:'A positive form is used where "-est" is meant.',
 k:'Positive form ranks something above every other member of its group.',
 x:[['Matt 22:38','αὕτη ἐστὶν ἡ μεγάλη καὶ πρώτη ἐντολή','ἡ μεγάλη','this is the great (= greatest) and first commandment']]});

C('adj', {g:'Comparative', n:'Comparative: Normal Usage', c:1,
 d:'A comparative form compares two things, often followed by ἤ or a genitive of comparison.',
 k:'"-er … than".',
 x:[['Matt 12:6','τοῦ ἱεροῦ μεῖζόν ἐστιν ὧδε','μεῖζόν','something greater than the temple is here'],
    ['Heb 4:12','τομώτερος ὑπὲρ πᾶσαν μάχαιραν δίστομον','τομώτερος','sharper than any two-edged sword']]});

C('adj', {g:'Comparative', n:'Comparative for Superlative',
 d:'A comparative form is used to mean "-est", reflecting Koine’s shrinking superlative.',
 k:'Comparative form, but more than two items are in view.',
 x:[['1 Cor 13:13','μείζων δὲ τούτων ἡ ἀγάπη','μείζων','and the greatest of these is love'],
    ['Luke 9:48','ὁ γὰρ μικρότερος ἐν πᾶσιν ὑμῖν','μικρότερος','for the one who is least among you all']]});

C('adj', {g:'Comparative', n:'Comparative for Elative',
 d:'A comparative form intensifies without comparing: "very".',
 k:'Comparative form with no object of comparison; translate "very".',
 x:[['Acts 17:22','ὡς δεισιδαιμονεστέρους ὑμᾶς θεωρῶ','δεισιδαιμονεστέρους','I see that you are very religious'],
    ['Acts 13:31','ὃς ὤφθη ἐπὶ ἡμέρας πλείους','πλείους','who appeared for many days']]});

C('adj', {g:'Superlative', n:'Superlative: “Normal” Usage', c:1,
 d:'A superlative form with its true "-est" sense (rare in the NT outside a few words).',
 k:'"-est", ranking among three or more.',
 x:[['Acts 16:17','δοῦλοι τοῦ θεοῦ τοῦ ὑψίστου','τοῦ ὑψίστου','servants of the Most High God'],
    ['Eph 3:8','ἐμοὶ τῷ ἐλαχιστοτέρῳ πάντων ἁγίων','τῷ ἐλαχιστοτέρῳ','to me, the very least of all the saints']]});

C('adj', {g:'Superlative', n:'Superlative for Elative', c:1,
 d:'A superlative form means "very", not "-est". This is its most common NT use.',
 k:'Superlative form, no comparison: translate "very".',
 x:[['Mark 4:1','συνάγεται πρὸς αὐτὸν ὄχλος πλεῖστος','πλεῖστος','a very large crowd gathered to him'],
    ['1 Cor 4:3','ἐμοὶ δὲ εἰς ἐλάχιστόν ἐστιν','ἐλάχιστόν','it is a very small thing to me']]});

C('adj', {g:'Superlative', n:'Superlative for Comparative', c:1,
 d:'A superlative form compares only two items.',
 k:'πρῶτος when only two are in view: "former / before".',
 x:[['Matt 21:28','προσελθὼν τῷ πρώτῳ εἶπεν','τῷ πρώτῳ','he went to the first [of the two sons]'],
    ['John 20:4','ὁ ἄλλος μαθητὴς … ἦλθεν πρῶτος εἰς τὸ μνημεῖον','πρῶτος','the other disciple reached the tomb first (= before Peter)']]});

C('adj', {g:'Position (with the article)', n:'Attributive Position', c:1,
 d:'The adjective is directly preceded by the article: article–adj–noun (1st), article–noun–article–adj (2nd), noun–article–adj (3rd). It modifies the noun.',
 k:'Article immediately before the adjective → attributive: "the good man".',
 x:[['Matt 4:5','εἰς τὴν ἁγίαν πόλιν','τὴν ἁγίαν πόλιν','into the holy city','First attributive.'],
    ['Acts 11:15','ἐπέπεσεν τὸ πνεῦμα τὸ ἅγιον ἐπʼ αὐτούς','τὸ πνεῦμα τὸ ἅγιον','the Holy Spirit fell on them','Second attributive.'],
    ['Luke 15:22','ἐξενέγκατε στολὴν τὴν πρώτην','στολὴν τὴν πρώτην','bring out a robe — the best one','Third attributive.']]});

C('adj', {g:'Position (with the article)', n:'Predicate Position', c:1,
 d:'The article stands before the noun but not before the adjective: adj–article–noun (1st) or article–noun–adj (2nd). The adjective asserts something, so supply "is".',
 k:'Article on the noun, none on the adjective → supply the verb "is".',
 x:[['Matt 5:9','μακάριοι οἱ εἰρηνοποιοί','μακάριοι','blessed are the peacemakers','First predicate.'],
    ['Jas 2:26','ἡ πίστις χωρὶς ἔργων νεκρά ἐστιν','νεκρά','faith without works is dead','Second predicate.']]});

C('adj', {g:'Position (without the article)', n:'Anarthrous Adjective-Noun', c:1,
 d:'With no article, an adjective before its noun is usually attributive, though sometimes predicate when context requires a verb.',
 k:'No articles: is a verb needed? If not, treat as attributive.',
 x:[['Luke 19:17','εὖγε, ἀγαθὲ δοῦλε','ἀγαθὲ δοῦλε','well done, good servant'],
    ['Jas 1:12','μακάριος ἀνὴρ ὃς ὑπομένει πειρασμόν','μακάριος','blessed is the man who endures trial','Predicate — the verb must be supplied.']]});

C('adj', {g:'Position (without the article)', n:'Anarthrous Noun-Adjective', c:1, a:'“fourth attributive”',
 d:'With no article, an adjective after its noun is usually attributive (Wallace’s "fourth attributive position").',
 k:'Noun then adjective, no article → normally attributive.',
 x:[['John 3:16','ἔχῃ ζωὴν αἰώνιον','ζωὴν αἰώνιον','have eternal life'],
    ['Mark 1:8','βαπτίσει ὑμᾶς ἐν πνεύματι ἁγίῳ','πνεύματι ἁγίῳ','he will baptize you with the Holy Spirit'],
    ['2 Tim 3:16','πᾶσα γραφὴ θεόπνευστος καὶ ὠφέλιμος','θεόπνευστος','every scripture is inspired and profitable','Debated: predicate is more likely here because the two adjectives are joined by καί.']]});

S('pro', 'Nouns', 'Pronouns', 'Know the classes (personal, demonstrative, relative, interrogative, indefinite, possessive, intensive, reflexive, reciprocal) and watch for the unusual uses: emphasis, resumption, sense agreement, and conceptual antecedents.');

C('pro', {g:'Personal', n:'Personal Pronoun: Nominative (emphatic)', c:1,
 d:'Because the verb already shows the subject, a nominative personal pronoun usually adds emphasis or contrast.',
 k:'ἐγώ, σύ, αὐτός … in the nominative with a finite verb: look for contrast or emphasis.',
 x:[['Mark 8:29','σὺ εἶ ὁ χριστός','σὺ','you are the Christ'],
    ['Jas 1:13','πειράζει δὲ αὐτὸς οὐδένα','αὐτὸς','and he himself tempts no one']]});

C('pro', {g:'Personal', n:'Personal Pronoun: Oblique Cases', c:1,
 d:'In the genitive, dative and accusative the personal pronoun is not emphatic; it simply refers.',
 k:'Unemphatic "him / her / them / his".',
 x:[['John 4:7','λέγει αὐτῇ ὁ Ἰησοῦς','αὐτῇ','Jesus said to her']]});

C('pro', {g:'Demonstrative', n:'Demonstrative: Regular Use', c:1,
 d:'οὗτος (near: "this") and ἐκεῖνος (far: "that") point out a person or thing.',
 k:'"This / that", with or without a noun.',
 x:[['Matt 8:27','ποταπός ἐστιν οὗτος','οὗτος','what kind of man is this?'],
    ['Matt 13:11','ἐκείνοις δὲ οὐ δέδοται','ἐκείνοις','but to them it has not been given']]});

C('pro', {g:'Demonstrative', n:'Demonstrative for Personal Pronoun',
 d:'A demonstrative is used simply as "he / she / it", often with a slight stress.',
 k:'Translate as a personal pronoun.',
 x:[['John 11:29','ἐκείνη δὲ ὡς ἤκουσεν ἠγέρθη ταχύ','ἐκείνη','when she heard it, she rose quickly'],
    ['John 5:6','τοῦτον ἰδὼν ὁ Ἰησοῦς','τοῦτον','when Jesus saw him']]});

C('pro', {g:'Demonstrative', n:'Pleonastic (Resumptive) Demonstrative',
 d:'A demonstrative repeats a subject or object already named, for emphasis.',
 k:'Redundant in English: "the one who healed me — that man said …".',
 x:[['John 5:11','ὁ ποιήσας με ὑγιῆ ἐκεῖνός μοι εἶπεν','ἐκεῖνός','the one who made me well, he said to me'],
    ['Rom 8:30','οὓς δὲ προώρισεν, τούτους καὶ ἐκάλεσεν','τούτους','those whom he predestined, these he also called']]});

C('pro', {g:'Demonstrative', n:'Conceptual Antecedent/Postcedent',
 d:'A (usually neuter singular) demonstrative refers not to a single noun but to a whole idea or phrase.',
 k:'τοῦτο with no matching noun: it points to the whole preceding or following idea.',
 x:[['Eph 2:8','καὶ τοῦτο οὐκ ἐξ ὑμῶν, θεοῦ τὸ δῶρον','τοῦτο','and this is not from yourselves; it is the gift of God','τοῦτο refers to the whole idea of salvation by grace through faith.'],
    ['Luke 14:20','γυναῖκα ἔγημα καὶ διὰ τοῦτο οὐ δύναμαι ἐλθεῖν','τοῦτο','I have married a wife, and for this reason I cannot come']]});

C('pro', {g:'Relative', n:'Relative Pronoun ὅς', c:1,
 d:'ὅς introduces a relative clause: it agrees with its antecedent in gender and number, but takes its case from its role in its own clause.',
 k:'"who / which / that"; check the antecedent and the case inside the clause.',
 x:[['John 1:26','μέσος ὑμῶν ἕστηκεν ὃν ὑμεῖς οὐκ οἴδατε','ὃν','among you stands one whom you do not know'],
    ['Acts 4:10','Ἰησοῦ Χριστοῦ … ὃν ὑμεῖς ἐσταυρώσατε','ὃν','Jesus Christ … whom you crucified']]});

C('pro', {g:'Relative', n:'Relative Pronoun: Attraction',
 d:'The relative pronoun takes the case of its antecedent instead of its own (attraction), or the antecedent takes the relative’s case (inverse attraction).',
 k:'The relative’s case does not fit its own clause.',
 x:[['Matt 24:50','ἐν ὥρᾳ ᾗ οὐ γινώσκει','ᾗ','at an hour which he does not know','Expected ἥν; attracted to dative.'],
    ['Mark 12:10','λίθον ὃν ἀπεδοκίμασαν οἱ οἰκοδομοῦντες','λίθον','the stone which the builders rejected','Inverse attraction: λίθον takes the relative’s case.']]});

C('pro', {g:'Relative', n:'Relative Pronoun ὅστις',
 d:'ὅστις is the "indefinite" relative, better described as generic ("whoever") or qualitative ("who is the kind of person who").',
 k:'"Whoever", or "who, being such, …".',
 x:[['Luke 14:27','ὅστις οὐ βαστάζει τὸν σταυρὸν ἑαυτοῦ','ὅστις','whoever does not carry his own cross'],
    ['Matt 7:15','τῶν ψευδοπροφητῶν, οἵτινες ἔρχονται πρὸς ὑμᾶς','οἵτινες','false prophets, who are the kind that come to you']]});

C('pro', {g:'Other classes', n:'Interrogative Pronoun', c:1,
 d:'τίς / τί asks "who? what? why?"; ποῖος "what kind?"; πόσος "how much?".',
 k:'An accented τίς / τί introducing a question.',
 x:[['Mark 8:27','τίνα με λέγουσιν οἱ ἄνθρωποι εἶναι','τίνα','who do people say that I am?'],
    ['Mark 11:28','ἐν ποίᾳ ἐξουσίᾳ ταῦτα ποιεῖς','ποίᾳ','by what kind of authority are you doing these things?']]});

C('pro', {g:'Other classes', n:'Indefinite Pronoun',
 d:'τις / τι (enclitic) introduces a member of a class without identifying it: "someone, anyone, a certain".',
 k:'Unaccented (or enclitic) τις: "anyone / a certain".',
 x:[['Matt 16:24','εἴ τις θέλει ὀπίσω μου ἐλθεῖν','τις','if anyone wants to follow me'],
    ['Heb 3:4','πᾶς γὰρ οἶκος κατασκευάζεται ὑπό τινος','τινος','for every house is built by someone']]});

C('pro', {g:'Other classes', n:'Intensive Pronoun αὐτός', c:1,
 d:'αὐτός in predicate position intensifies ("himself"); in attributive position it identifies ("the same").',
 k:'αὐτὸς ὁ … = "… himself"; ὁ αὐτός = "the same".',
 x:[['Mark 12:36','αὐτὸς Δαυὶδ εἶπεν ἐν τῷ πνεύματι','αὐτὸς','David himself said in the Spirit','Intensive.'],
    ['Jas 3:10','ἐκ τοῦ αὐτοῦ στόματος ἐξέρχεται εὐλογία καὶ κατάρα','τοῦ αὐτοῦ','from the same mouth come blessing and cursing','Identifying adjective.']]});

C('pro', {g:'Other classes', n:'Reflexive Pronoun',
 d:'ἐμαυτοῦ, σεαυτοῦ, ἑαυτοῦ: the action turns back on the subject.',
 k:'"Myself / yourself / himself" as an object.',
 x:[['Matt 4:6','βάλε σεαυτὸν κάτω','σεαυτὸν','throw yourself down'],
    ['Rom 5:8','συνίστησιν δὲ τὴν ἑαυτοῦ ἀγάπην εἰς ἡμᾶς ὁ θεός','ἑαυτοῦ','God shows his own love for us']]});

C('pro', {g:'Other classes', n:'Reciprocal Pronoun',
 d:'ἀλλήλων: an interchange of action within a group.',
 k:'"One another".',
 x:[['John 13:34','ἀγαπᾶτε ἀλλήλους','ἀλλήλους','love one another'],
    ['Eph 4:25','ἐσμὲν ἀλλήλων μέλη','ἀλλήλων','we are members of one another']]});
