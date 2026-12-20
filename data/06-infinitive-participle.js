/* Part II — Infinitive and participle */

S('inf', 'Verbs', 'Infinitive', 'A verbal noun. Adverbially it gives purpose, result, time, cause, or completes another verb; substantivally it serves as subject, object, indirect discourse, apposition or explanation. Structural clues (εἰς τό, διὰ τό, ὥστε, ἐν τῷ, πρὸ τοῦ) help.');

C('inf', {g:'Adverbial', n:'Purpose Infinitive', c:1,
 d:'The infinitive states the goal of the controlling verb. Clues: simple infinitive after a verb of motion, τοῦ, εἰς τό, πρὸς τό.',
 k:'Supply "in order to" or "for the purpose of".',
 x:[['Matt 5:17','μὴ νομίσητε ὅτι ἦλθον καταλῦσαι τὸν νόμον','καταλῦσαι','do not think that I came to abolish the law'],
    ['Rom 1:11','ἐπιποθῶ γὰρ ἰδεῖν ὑμᾶς, ἵνα … εἰς τὸ στηριχθῆναι ὑμᾶς','εἰς τὸ στηριχθῆναι','I long to see you … so that you may be strengthened']]});

C('inf', {g:'Adverbial', n:'Result Infinitive', c:1,
 d:'The infinitive states the outcome of the main verb, intended or not. Clue: ὥστε (also εἰς τό, πρὸς τό).',
 k:'Supply "so that" or "with the result that".',
 x:[['Luke 5:7','ἔπλησαν ἀμφότερα τὰ πλοῖα ὥστε βυθίζεσθαι αὐτά','ὥστε βυθίζεσθαι','they filled both boats, so that they began to sink'],
    ['1 Cor 13:2','κἂν ἔχω πᾶσαν τὴν πίστιν ὥστε ὄρη μεθιστάναι','ὥστε ὄρη μεθιστάναι','if I have all faith so as to remove mountains']]});

C('inf', {g:'Adverbial', n:'Temporal Infinitive: Antecedent', c:1, a:'μετὰ τό + infinitive',
 d:'The infinitive’s action comes before that of the main verb.',
 k:'μετὰ τό + infinitive: "after".',
 x:[['Matt 26:32','μετὰ δὲ τὸ ἐγερθῆναί με προάξω ὑμᾶς','μετὰ … τὸ ἐγερθῆναί','after I am raised up, I will go ahead of you']]});

C('inf', {g:'Adverbial', n:'Temporal Infinitive: Contemporaneous', c:1, a:'ἐν τῷ + infinitive',
 d:'The infinitive’s action happens at the same time as the main verb.',
 k:'ἐν τῷ + infinitive: "while, as, when".',
 x:[['Matt 13:4','ἐν τῷ σπείρειν αὐτὸν ἃ μὲν ἔπεσεν παρὰ τὴν ὁδόν','ἐν τῷ σπείρειν','as he sowed, some seeds fell along the path'],
    ['Luke 3:21','ἐν τῷ βαπτισθῆναι ἅπαντα τὸν λαόν','ἐν τῷ βαπτισθῆναι','when all the people were baptized']]});

C('inf', {g:'Adverbial', n:'Temporal Infinitive: Subsequent', c:1, a:'πρὸ τοῦ / πρίν + infinitive',
 d:'The infinitive’s action comes after that of the main verb.',
 k:'πρὸ τοῦ, πρίν, πρὶν ἤ + infinitive: "before".',
 x:[['Matt 6:8','οἶδεν ὁ πατὴρ ὑμῶν ὧν χρείαν ἔχετε πρὸ τοῦ ὑμᾶς αἰτῆσαι αὐτόν','πρὸ τοῦ ὑμᾶς αἰτῆσαι','your Father knows what you need before you ask him'],
    ['John 8:58','πρὶν Ἀβραὰμ γενέσθαι ἐγὼ εἰμί','πρὶν Ἀβραὰμ γενέσθαι','before Abraham was, I am']]});

C('inf', {g:'Adverbial', n:'Causal Infinitive', c:1,
 d:'The infinitive gives the reason for the main verb. Clue: διὰ τό + infinitive.',
 k:'Supply "because".',
 x:[['Mark 4:6','διὰ τὸ μὴ ἔχειν ῥίζαν ἐξηράνθη','διὰ τὸ μὴ ἔχειν','because it had no root, it withered away'],
    ['Heb 7:24','ὁ δὲ διὰ τὸ μένειν αὐτὸν εἰς τὸν αἰῶνα','διὰ τὸ μένειν','but he, because he continues forever']]});

C('inf', {g:'Adverbial', n:'Complementary Infinitive', a:'supplementary', c:1,
 d:'The infinitive completes a "helper" verb such as δύναμαι, θέλω, μέλλω, ἄρχομαι, ζητέω, ὀφείλω.',
 k:'Helper verb + infinitive; the infinitive finishes the thought.',
 x:[['Matt 6:24','οὐ δύνασθε θεῷ δουλεύειν καὶ μαμωνᾷ','δουλεύειν','you cannot serve God and money'],
    ['Phil 1:12','γινώσκειν δὲ ὑμᾶς βούλομαι','γινώσκειν','I want you to know']]});

C('inf', {g:'Substantival', n:'Infinitive as Subject', c:1,
 d:'The infinitive (or infinitive phrase) is the subject of a verb, often with impersonal δεῖ, ἔξεστιν, καλόν ἐστιν.',
 k:'Replace the infinitive with "X" and ask whether X is the subject.',
 x:[['Phil 1:21','ἐμοὶ γὰρ τὸ ζῆν Χριστὸς καὶ τὸ ἀποθανεῖν κέρδος','τὸ ζῆν','for to me, to live is Christ and to die is gain'],
    ['Mark 9:5','καλόν ἐστιν ἡμᾶς ὧδε εἶναι','εἶναι','it is good for us to be here']]});

C('inf', {g:'Substantival', n:'Infinitive as Direct Object',
 d:'The infinitive is the object of a verb that is not a helper verb and not a verb of perception or communication.',
 k:'Replace the infinitive with "X": is X the thing done to?',
 x:[['Phil 2:13','ὁ ἐνεργῶν ἐν ὑμῖν καὶ τὸ θέλειν καὶ τὸ ἐνεργεῖν','τὸ θέλειν','who works in you both to will and to work'],
    ['2 Cor 8:11','νυνὶ δὲ καὶ τὸ ποιῆσαι ἐπιτελέσατε','τὸ ποιῆσαι','now finish doing it']]});

C('inf', {g:'Substantival', n:'Infinitive of Indirect Discourse', c:1,
 d:'After a verb of perception or communication, the infinitive reports what was said or thought (often with an accusative subject).',
 k:'Verb of saying/thinking + infinitive: translate "that" + finite verb.',
 x:[['Mark 12:18','Σαδδουκαῖοι … οἵτινες λέγουσιν ἀνάστασιν μὴ εἶναι','εἶναι','Sadducees, who say that there is no resurrection'],
    ['Jas 2:14','ἐὰν πίστιν λέγῃ τις ἔχειν','ἔχειν','if someone says he has faith']]});

C('inf', {g:'Substantival', n:'Appositional Infinitive', c:1,
 d:'The infinitive stands beside a noun or pronoun (often τοῦτο, αὕτη) and defines it.',
 k:'Insert "namely".',
 x:[['Jas 1:27','θρησκεία καθαρὰ … αὕτη ἐστίν, ἐπισκέπτεσθαι ὀρφανοὺς καὶ χήρας','ἐπισκέπτεσθαι','pure religion is this: to visit orphans and widows'],
    ['Phil 1:29','ὑμῖν ἐχαρίσθη … οὐ μόνον τὸ εἰς αὐτὸν πιστεύειν ἀλλὰ καὶ τὸ ὑπὲρ αὐτοῦ πάσχειν','τὸ εἰς αὐτὸν πιστεύειν','it has been granted to you … namely, not only to believe in him but also to suffer for him']]});

C('inf', {g:'Substantival', n:'Epexegetical Infinitive', c:1,
 d:'The infinitive explains or qualifies a noun or adjective (authority to …, free to …, ready to …).',
 k:'Supply "to" or "namely" after a noun/adjective that needs completion.',
 x:[['Luke 10:19','δέδωκα ὑμῖν τὴν ἐξουσίαν τοῦ πατεῖν ἐπάνω ὄφεων','τοῦ πατεῖν','I have given you authority to tread on serpents'],
    ['1 Cor 7:39','ἐλευθέρα ἐστὶν ᾧ θέλει γαμηθῆναι','γαμηθῆναι','she is free to marry whom she wishes']]});

S('ptc', 'Verbs', 'Participle', 'A verbal adjective. Decide first whether it is adjectival (attributive or substantival) or verbal; if adverbial, ask which relation it has to the main verb. Tense mostly shows time relative to the main verb: aorist usually prior, present usually simultaneous.');

C('ptc', {g:'Adjectival', n:'Adjectival Participle (attributive/predicate)', c:1, a:'adjectival proper',
 d:'The participle modifies a noun, either attributively (often with the article) or as a predicate.',
 k:'A noun is present for the participle to describe: "the living water".',
 x:[['John 4:11','πόθεν οὖν ἔχεις τὸ ὕδωρ τὸ ζῶν;','τὸ ζῶν','where then do you get this living water?'],
    ['Heb 4:12','ζῶν γὰρ ὁ λόγος τοῦ θεοῦ','ζῶν','for the word of God is living','Predicate participle.']]});

C('ptc', {g:'Adjectival', n:'Substantival Participle', a:'independent', c:1,
 d:'The participle functions as a noun, usually with the article: "the one who …".',
 k:'No noun to modify: translate "the one who / those who".',
 x:[['John 3:16','ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν μὴ ἀπόληται','ὁ πιστεύων','that everyone who believes in him should not perish'],
    ['Luke 1:45','μακαρία ἡ πιστεύσασα','ἡ πιστεύσασα','blessed is she who believed']]});

C('ptc', {g:'Adverbial', n:'Temporal Participle', c:1,
 d:'The participle answers "when?". Aorist participles usually precede the main verb ("after"), present participles are usually contemporaneous ("while").',
 k:'Translate "after …" or "while …".',
 x:[['Matt 4:2','νηστεύσας ἡμέρας τεσσεράκοντα … ὕστερον ἐπείνασεν','νηστεύσας','after he had fasted forty days … he was hungry'],
    ['Mark 2:14','παράγων εἶδεν Λευίν','παράγων','as he passed by, he saw Levi']]});

C('ptc', {g:'Adverbial', n:'Participle of Manner',
 d:'The participle describes the emotion or attitude with which the main action is done.',
 k:'Answers "how?" with an emotion or attitude: "-ing" or "with …".',
 x:[['Matt 19:22','ἀπῆλθεν λυπούμενος','λυπούμενος','he went away grieving'],
    ['Acts 5:41','ἐπορεύοντο χαίροντες','χαίροντες','they went on their way rejoicing']]});

C('ptc', {g:'Adverbial', n:'Participle of Means', c:1,
 d:'The participle gives the means by which the main action is accomplished.',
 k:'Supply "by means of".',
 x:[['Matt 27:4','ἥμαρτον παραδοὺς αἷμα ἀθῷον','παραδοὺς','I have sinned by betraying innocent blood'],
    ['Phil 2:7','ἑαυτὸν ἐκένωσεν μορφὴν δούλου λαβών','λαβών','he emptied himself by taking the form of a servant'],
    ['1 Pet 5:6–7','ταπεινώθητε … πᾶσαν τὴν μέριμναν ὑμῶν ἐπιρίψαντες ἐπʼ αὐτόν','ἐπιρίψαντες','humble yourselves … by casting all your anxiety on him']]});

C('ptc', {g:'Adverbial', n:'Causal Participle', c:1,
 d:'The participle gives the reason for the main verb.',
 k:'Supply "because" or "since".',
 x:[['Matt 1:19','Ἰωσὴφ δὲ … δίκαιος ὢν','ὢν','Joseph, because he was a righteous man'],
    ['John 4:6','ὁ οὖν Ἰησοῦς κεκοπιακὼς ἐκ τῆς ὁδοιπορίας ἐκαθέζετο','κεκοπιακὼς','Jesus, because he was tired from the journey, sat down']]});

C('ptc', {g:'Adverbial', n:'Conditional Participle', c:1,
 d:'The participle gives the condition on which the main verb depends; it functions like the protasis of a condition.',
 k:'Supply "if".',
 x:[['Gal 6:9','θερίσομεν μὴ ἐκλυόμενοι','ἐκλυόμενοι','we will reap, if we do not give up'],
    ['Matt 21:22','πάντα ὅσα ἂν αἰτήσητε ἐν τῇ προσευχῇ πιστεύοντες λήμψεσθε','πιστεύοντες','whatever you ask in prayer, you will receive, if you believe']]});

C('ptc', {g:'Adverbial', n:'Concessive Participle', c:1,
 d:'The main verb is true in spite of the participle’s action or state. Sometimes marked by καίπερ.',
 k:'Supply "although".',
 x:[['Eph 2:1','ὑμᾶς ὄντας νεκρούς','ὄντας','although you were dead'],
    ['Phil 2:6','ὃς ἐν μορφῇ θεοῦ ὑπάρχων','ὑπάρχων','who, although he existed in the form of God'],
    ['1 Pet 1:8','ὃν οὐκ ἰδόντες ἀγαπᾶτε','ἰδόντες','though you have not seen him, you love him']]});

C('ptc', {g:'Adverbial', n:'Purpose (Telic) Participle', c:1,
 d:'The participle states the aim of the main verb; it is usually a future or present participle following the main verb.',
 k:'Supply "in order to" / "with the purpose of".',
 x:[['Matt 27:49','εἰ ἔρχεται Ἠλίας σώσων αὐτόν','σώσων','whether Elijah will come to save him'],
    ['Acts 3:26','ἀπέστειλεν αὐτὸν εὐλογοῦντα ὑμᾶς','εὐλογοῦντα','he sent him to bless you']]});

C('ptc', {g:'Adverbial', n:'Result Participle', c:1,
 d:'The participle gives the outcome of the main verb; it follows the main verb and is normally present tense.',
 k:'Supply "with the result that".',
 x:[['Luke 4:15','ἐδίδασκεν ἐν ταῖς συναγωγαῖς αὐτῶν δοξαζόμενος ὑπὸ πάντων','δοξαζόμενος','he was teaching in their synagogues, with the result that he was praised by all'],
    ['Eph 5:18–19','πληροῦσθε ἐν πνεύματι, λαλοῦντες ἑαυτοῖς','λαλοῦντες','be filled by the Spirit, with the result that you speak to one another']]});

C('ptc', {g:'Other dependent verbal uses', n:'Attendant Circumstance Participle', c:1,
 d:'The participle shares the mood of the main verb and is translated as a finite verb joined by "and". Structure: usually aorist participle + aorist main verb (often imperative), participle first, in narrative.',
 k:'Translate as a coordinate verb: "go and …", "rise and …".',
 x:[['Matt 28:19','πορευθέντες οὖν μαθητεύσατε πάντα τὰ ἔθνη','πορευθέντες','go and make disciples of all nations'],
    ['Acts 10:13','ἀναστάς, Πέτρε, θῦσον καὶ φάγε','ἀναστάς','get up, Peter; kill and eat'],
    ['Luke 16:6','καθίσας ταχέως γράψον πεντήκοντα','καθίσας','sit down quickly and write fifty']]});

C('ptc', {g:'Other dependent verbal uses', n:'Participle of Indirect Discourse',
 d:'An anarthrous accusative participle with an accusative noun after a verb of perception, reporting what was perceived.',
 k:'"Heard that there was …": turn the participle into a finite verb after "that".',
 x:[['Acts 7:12','ἀκούσας δὲ Ἰακὼβ ὄντα σιτία εἰς Αἴγυπτον','ὄντα','when Jacob heard that there was grain in Egypt'],
    ['Phil 2:3','ἀλλήλους ἡγούμενοι ὑπερέχοντας ἑαυτῶν','ὑπερέχοντας','regarding one another as more important than yourselves']]});

C('ptc', {g:'Other dependent verbal uses', n:'Complementary Participle',
 d:'A participle that completes the thought of another verb, usually a verb of ceasing, continuing or finishing (παύομαι, τελέω, ἐγκακέω). Listed in ExSyn rather than Basics.',
 k:'The main verb needs the participle to make sense: “I do not cease giving thanks”.',
 x:[['Eph 1:16','οὐ παύομαι εὐχαριστῶν ὑπὲρ ὑμῶν','εὐχαριστῶν','I do not cease giving thanks for you'],
    ['Gal 6:9','τὸ δὲ καλὸν ποιοῦντες μὴ ἐγκακῶμεν','ποιοῦντες','let us not grow weary of doing good']]});

C('ptc', {g:'Other dependent verbal uses', n:'Periphrastic Participle', c:1,
 d:'An anarthrous participle with a form of εἰμί (or ὑπάρχω) to form one verbal idea.',
 k:'εἰμί + participle = one tense (present, imperfect, future, perfect, pluperfect periphrastic).',
 x:[['Matt 7:29','ἦν γὰρ διδάσκων αὐτούς','ἦν … διδάσκων','for he was teaching them','Imperfect periphrastic.'],
    ['Col 1:6','ἐν παντὶ τῷ κόσμῳ ἐστὶν καρποφορούμενον','ἐστὶν καρποφορούμενον','in all the world it is bearing fruit','Present periphrastic.'],
    ['Mark 13:25','οἱ ἀστέρες ἔσονται ἐκ τοῦ οὐρανοῦ πίπτοντες','ἔσονται … πίπτοντες','the stars will be falling from heaven','Future periphrastic.']]});

C('ptc', {g:'Other dependent verbal uses', n:'Redundant Participle', a:'pleonastic',
 d:'A participle of saying or answering that repeats the idea of the main verb (often Semitic).',
 k:'ἀποκριθεὶς εἶπεν, λέγων: can often be left untranslated.',
 x:[['Matt 11:25','ἀποκριθεὶς ὁ Ἰησοῦς εἶπεν','ἀποκριθεὶς','Jesus answered (lit. answering, said)'],
    ['Luke 12:17','διελογίζετο ἐν ἑαυτῷ λέγων','λέγων','he thought to himself, saying']]});

C('ptc', {g:'Independent verbal uses', n:'Imperatival Participle', ab:1,
 d:'A participle with no finite verb to hang on, functioning as an imperative. Rare — avoid it when an adverbial reading is possible.',
 k:'No main verb in sight; the context is a list of commands.',
 x:[['Rom 12:9','ἀποστυγοῦντες τὸ πονηρόν, κολλώμενοι τῷ ἀγαθῷ','ἀποστυγοῦντες','hate what is evil, cling to what is good'],
    ['1 Pet 2:18','οἱ οἰκέται ὑποτασσόμενοι … τοῖς δεσπόταις','ὑποτασσόμενοι','servants, be submissive to your masters']]});

C('ptc', {g:'Participle absolute', n:'Nominative Absolute Participle',
 d:'A substantival participle in the nominative standing first as the logical subject, then picked up by a pronoun in another case (a pendent nominative).',
 k:'ὁ + participle at the start, then a resumptive pronoun.',
 x:[['Rev 3:21','ὁ νικῶν δώσω αὐτῷ καθίσαι μετʼ ἐμοῦ','ὁ νικῶν','the one who conquers, I will grant him to sit with me'],
    ['John 7:38','ὁ πιστεύων εἰς ἐμέ … ποταμοὶ ἐκ τῆς κοιλίας αὐτοῦ ῥεύσουσιν','ὁ πιστεύων','whoever believes in me … out of his heart will flow rivers']]});

C('ptc', {g:'Participle absolute', n:'Genitive Absolute Participle', c:1,
 d:'A genitive participle with a genitive noun/pronoun, unconnected to the main clause, giving its circumstances (usually temporal).',
 k:'Genitive participle + genitive subject at the start; translate "while / when …".',
 x:[['Rom 7:3','ζῶντος τοῦ ἀνδρὸς μοιχαλὶς χρηματίσει','ζῶντος τοῦ ἀνδρὸς','while her husband is alive, she will be called an adulteress'],
    ['Matt 9:18','ταῦτα αὐτοῦ λαλοῦντος αὐτοῖς','αὐτοῦ λαλοῦντος','while he was saying these things to them']]});
