/* Part III — Syntax of the clause */

S('cls', 'Clauses', 'Greek clauses', 'A clause has a subject and predicate. Independent clauses stand alone; dependent clauses work as a noun, an adjective or an adverb within a larger sentence. Classify by structure first, then by function.');

C('cls', {g:'Independent clauses', n:'Independent Clause (coordinating conjunction)', c:1,
 d:'A clause not subordinate to another, introduced by a coordinating conjunction such as καί, δέ, ἀλλά, γάρ, οὖν.',
 k:'Could stand as its own sentence; joined by a coordinating conjunction.',
 x:[['John 1:1','ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν','καὶ ὁ λόγος ἦν πρὸς τὸν θεόν','in the beginning was the Word, and the Word was with God']]});

C('cls', {g:'Independent clauses', n:'Asyndeton',
 d:'An independent clause with no connecting word at all — often for solemnity, emphasis or a new section.',
 k:'No conjunction at the start of the clause.',
 x:[['John 11:35','ἐδάκρυσεν ὁ Ἰησοῦς','ἐδάκρυσεν ὁ Ἰησοῦς','Jesus wept'],
    ['1 Thess 5:16–17','πάντοτε χαίρετε, ἀδιαλείπτως προσεύχεσθε','ἀδιαλείπτως προσεύχεσθε','rejoice always; pray constantly']]});

C('cls', {g:'Dependent clauses', n:'Substantival Clause', c:1,
 d:'A dependent clause functioning as a noun: subject, predicate nominative, direct object, indirect discourse, apposition. Formed with infinitives, participles, ὅτι/ἵνα clauses, or relative clauses.',
 k:'Replace the clause with "it / X": does it fill a noun slot?',
 x:[['Matt 12:16','ἐπετίμησεν αὐτοῖς ἵνα μὴ φανερὸν αὐτὸν ποιήσωσιν','ἵνα μὴ φανερὸν αὐτὸν ποιήσωσιν','he warned them not to make him known','Direct object.'],
    ['Matt 5:17','μὴ νομίσητε ὅτι ἦλθον καταλῦσαι τὸν νόμον','ὅτι ἦλθον καταλῦσαι τὸν νόμον','do not think that I came to abolish the law','Indirect discourse.']]});

C('cls', {g:'Dependent clauses', n:'Adjectival Clause', c:1,
 d:'A dependent clause that describes, explains or restricts a noun — most often a relative clause or an attributive participle.',
 k:'The clause tells you which one / what kind about a noun.',
 x:[['Matt 7:24','ἀνδρὶ φρονίμῳ, ὅστις ᾠκοδόμησεν αὐτοῦ τὴν οἰκίαν ἐπὶ τὴν πέτραν','ὅστις ᾠκοδόμησεν αὐτοῦ τὴν οἰκίαν','a wise man, who built his house on the rock'],
    ['John 1:9','τὸ φῶς τὸ ἀληθινόν, ὃ φωτίζει πάντα ἄνθρωπον','ὃ φωτίζει πάντα ἄνθρωπον','the true light, which gives light to everyone']]});

C('cls', {g:'Dependent clauses', n:'Adverbial Clause', c:1,
 d:'A dependent clause that modifies a verb, giving cause, comparison, condition, concession, place, purpose, result, time or means.',
 k:'Answers why? when? where? how? if? with what result?',
 x:[['Matt 6:19','ὅπου σὴς καὶ βρῶσις ἀφανίζει','ὅπου σὴς καὶ βρῶσις ἀφανίζει','where moth and rust destroy','Local.'],
    ['John 6:24','ὅτε οὖν εἶδεν ὁ ὄχλος','ὅτε οὖν εἶδεν ὁ ὄχλος','so when the crowd saw','Temporal.']]});

S('conj', 'Clauses', 'Conjunctions', 'Conjunctions show how thoughts relate. Logical conjunctions link clauses of equal rank; adverbial conjunctions introduce dependent clauses; substantival ones introduce noun clauses.');

C('conj', {g:'Logical', n:'Ascensive Conjunction',
 d:'Marks a final addition or point of focus.',
 k:'Translate καί / δέ / μηδέ as "even".',
 x:[['1 Cor 2:10','τὸ γὰρ πνεῦμα πάντα ἐραυνᾷ, καὶ τὰ βάθη τοῦ θεοῦ','καὶ','for the Spirit searches everything, even the depths of God'],
    ['Eph 5:3','πορνεία δὲ καὶ ἀκαθαρσία πᾶσα … μηδὲ ὀνομαζέσθω ἐν ὑμῖν','μηδὲ','sexual immorality and all impurity must not even be named among you']]});

C('conj', {g:'Logical', n:'Connective Conjunction', a:'continuative, coordinate', c:1,
 d:'Simply adds another element to the discussion.',
 k:'"And, also" (καί, δέ, τε).',
 x:[['Eph 1:3','εὐλογητὸς ὁ θεὸς καὶ πατὴρ τοῦ κυρίου ἡμῶν','καὶ','blessed be the God and Father of our Lord'],
    ['Luke 6:9','εἶπεν δὲ ὁ Ἰησοῦς πρὸς αὐτούς','δὲ','and Jesus said to them']]});

C('conj', {g:'Logical', n:'Contrastive Conjunction', a:'adversative', c:1,
 d:'Introduces a contrast or opposing thought.',
 k:'"But, rather, however" (ἀλλά, δέ, πλήν, καί in context).',
 x:[['Matt 5:17','οὐκ ἦλθον καταλῦσαι ἀλλὰ πληρῶσαι','ἀλλὰ','I did not come to abolish but to fulfill'],
    ['John 15:16','οὐχ ὑμεῖς με ἐξελέξασθε, ἀλλʼ ἐγὼ ἐξελεξάμην ὑμᾶς','ἀλλʼ','you did not choose me, but I chose you']]});

C('conj', {g:'Logical', n:'Correlative Conjunctions', a:'paired',
 d:'Paired conjunctions that work together: μέν … δέ, οὔτε … οὔτε, τε … καί, καί … καί.',
 k:'Look for the partner later in the sentence.',
 x:[['Matt 9:37','ὁ μὲν θερισμὸς πολύς, οἱ δὲ ἐργάται ὀλίγοι','μὲν … δὲ','the harvest is plentiful, but the workers are few'],
    ['Mark 14:68','οὔτε οἶδα οὔτε ἐπίσταμαι σὺ τί λέγεις','οὔτε … οὔτε','I neither know nor understand what you are saying']]});

C('conj', {g:'Logical', n:'Disjunctive Conjunction', a:'alternative',
 d:'Gives an alternative.',
 k:'"Or" (ἤ).',
 x:[['Matt 5:17','καταλῦσαι τὸν νόμον ἢ τοὺς προφήτας','ἢ','to abolish the Law or the Prophets'],
    ['Matt 5:36','οὐ δύνασαι μίαν τρίχα λευκὴν ποιῆσαι ἢ μέλαιναν','ἢ','you cannot make one hair white or black']]});

C('conj', {g:'Logical', n:'Emphatic Conjunction',
 d:'Intensifies the statement.',
 k:'"Certainly, indeed" (γε, μενοῦνγε, ἀμήν, ναί).',
 x:[['Rom 8:32','ὅς γε τοῦ ἰδίου υἱοῦ οὐκ ἐφείσατο','γε','who indeed did not spare his own Son'],
    ['Phil 3:8','ἀλλὰ μενοῦνγε καὶ ἡγοῦμαι πάντα ζημίαν εἶναι','μενοῦνγε','but more than that, I count everything as loss']]});

C('conj', {g:'Logical', n:'Explanatory Conjunction', c:1,
 d:'Introduces an explanation or further information.',
 k:'"For, you see" (γάρ, δέ, εἰ in some contexts).',
 x:[['John 3:16','οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον','γὰρ','for God so loved the world'],
    ['John 4:8','οἱ γὰρ μαθηταὶ αὐτοῦ ἀπεληλύθεισαν εἰς τὴν πόλιν','γὰρ','for his disciples had gone into the town']]});

C('conj', {g:'Logical', n:'Inferential Conjunction', c:1,
 d:'Draws a deduction, conclusion or summary from what precedes.',
 k:'"Therefore, so, then" (οὖν, ἄρα, διό, διότι, ὥστε).',
 x:[['Rom 12:1','παρακαλῶ οὖν ὑμᾶς, ἀδελφοί','οὖν','I appeal to you therefore, brothers'],
    ['Rom 15:7','διὸ προσλαμβάνεσθε ἀλλήλους','διὸ','therefore welcome one another']]});

C('conj', {g:'Logical', n:'Transitional Conjunction', c:1,
 d:'Moves to a new topic or the next stage of the narrative.',
 k:'"Now, then" (δέ, οὖν) at a seam in the text.',
 x:[['Matt 1:18','τοῦ δὲ Ἰησοῦ Χριστοῦ ἡ γένεσις οὕτως ἦν','δὲ','now the birth of Jesus Christ took place in this way'],
    ['John 5:10','ἔλεγον οὖν οἱ Ἰουδαῖοι τῷ τεθεραπευμένῳ','οὖν','so the Jews said to the man who had been healed']]});

C('conj', {g:'Adverbial', n:'Causal Conjunction', c:1,
 d:'Gives the basis or reason (ὅτι, διότι, ἐπεί, ἐπειδή, καθότι, γάρ).',
 k:'"Because, since".',
 x:[['Luke 1:34','πῶς ἔσται τοῦτο, ἐπεὶ ἄνδρα οὐ γινώσκω;','ἐπεὶ','how will this be, since I am a virgin?'],
    ['John 5:27','ἐξουσίαν ἔδωκεν αὐτῷ κρίσιν ποιεῖν, ὅτι υἱὸς ἀνθρώπου ἐστίν','ὅτι','he gave him authority to judge, because he is the Son of Man']]});

C('conj', {g:'Adverbial', n:'Comparative Conjunction', a:'manner',
 d:'Draws an analogy (καθώς, ὡς, ὥσπερ, οὕτως, ὡσεί).',
 k:'"Just as, like, in the same way".',
 x:[['Eph 4:32','χαριζόμενοι ἑαυτοῖς καθὼς καὶ ὁ θεὸς ἐν Χριστῷ ἐχαρίσατο ὑμῖν','καθὼς','forgiving one another, just as God in Christ forgave you'],
    ['1 Cor 2:11','οὕτως καὶ τὰ τοῦ θεοῦ οὐδεὶς ἔγνωκεν','οὕτως','so also no one knows the things of God']]});

C('conj', {g:'Adverbial', n:'Conditional Conjunction', c:1,
 d:'Introduces a condition (εἰ, ἐάν).',
 k:'"If".',
 x:[['John 5:31','ἐὰν ἐγὼ μαρτυρῶ περὶ ἐμαυτοῦ','ἐὰν','if I bear witness about myself'],
    ['1 Cor 2:8','εἰ γὰρ ἔγνωσαν','εἰ','for if they had known']]});

C('conj', {g:'Adverbial', n:'Local Conjunction', a:'sphere',
 d:'Gives the place or sphere of the action (ὅπου, οὗ).',
 k:'"Where".',
 x:[['Matt 6:19','ὅπου σὴς καὶ βρῶσις ἀφανίζει','ὅπου','where moth and rust destroy'],
    ['Rom 4:15','οὗ δὲ οὐκ ἔστιν νόμος, οὐδὲ παράβασις','οὗ','where there is no law there is no transgression']]});

C('conj', {g:'Adverbial', n:'Purpose Conjunction', c:1,
 d:'Gives the goal of an action (ἵνα, ὅπως, μήπως, μήποτε).',
 k:'"In order that, so that".',
 x:[['John 5:34','ταῦτα λέγω ἵνα ὑμεῖς σωθῆτε','ἵνα','I say these things so that you may be saved'],
    ['Acts 9:24','παρετηροῦντο δὲ καὶ τὰς πύλας … ὅπως αὐτὸν ἀνέλωσιν','ὅπως','they were watching the gates … in order to kill him']]});

C('conj', {g:'Adverbial', n:'Result Conjunction', c:1,
 d:'Gives the outcome (ὥστε, ὡς, ἵνα in some contexts).',
 k:'"So that, with the result that".',
 x:[['John 3:16','οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον, ὥστε τὸν υἱὸν τὸν μονογενῆ ἔδωκεν','ὥστε','God so loved the world that he gave his only Son'],
    ['John 9:2','τίς ἥμαρτεν … ἵνα τυφλὸς γεννηθῇ;','ἵνα','who sinned … that he was born blind?']]});

C('conj', {g:'Adverbial', n:'Temporal Conjunction', c:1,
 d:'Gives the time of the action (ὅτε, ὅταν, ἕως, ἄχρι, μέχρι, ὡς, ἐπάν).',
 k:'"When, whenever, until, while".',
 x:[['John 6:24','ὅτε οὖν εἶδεν ὁ ὄχλος','ὅτε','so when the crowd saw'],
    ['Luke 21:24','ἄχρι οὗ πληρωθῶσιν καιροὶ ἐθνῶν','ἄχρι','until the times of the Gentiles are fulfilled']]});

C('conj', {g:'Substantival', n:'Content Conjunction', c:1,
 d:'Introduces a noun clause: subject, object, indirect discourse or apposition (ὅτι, ἵνα, ὅπως).',
 k:'"That" introducing what is said, known, or asked.',
 x:[['1 Cor 15:3','παρέδωκα γὰρ ὑμῖν … ὅτι Χριστὸς ἀπέθανεν ὑπὲρ τῶν ἁμαρτιῶν ἡμῶν','ὅτι','for I delivered to you … that Christ died for our sins'],
    ['John 4:19','κύριε, θεωρῶ ὅτι προφήτης εἶ σύ','ὅτι','sir, I perceive that you are a prophet']]});

C('conj', {g:'Substantival', n:'Epexegetical Conjunction',
 d:'Introduces a clause that completes or explains a noun or adjective (ἵνα, ὅτι).',
 k:'"That" after "worthy", "what sort of", etc.',
 x:[['Luke 7:6','οὐ γὰρ ἱκανός εἰμι ἵνα ὑπὸ τὴν στέγην μου εἰσέλθῃς','ἵνα','for I am not worthy that you should come under my roof'],
    ['Matt 8:27','ποταπός ἐστιν οὗτος ὅτι καὶ οἱ ἄνεμοι καὶ ἡ θάλασσα αὐτῷ ὑπακούουσιν','ὅτι','what sort of man is this, that even winds and sea obey him?']]});

S('cond', 'Clauses', 'Conditional sentences', 'Protasis (“if”) + apodosis (“then”). The four classes differ in how the protasis is presented: assumed true for argument’s sake, contrary to fact, uncertain but likely (or general), or remote.');

C('cond', {g:'Classes', n:'First Class Condition', a:'assumed true for argument’s sake', c:1,
 d:'εἰ + indicative (any tense) in the protasis; any mood in the apodosis. The speaker assumes the condition true for the sake of argument — not necessarily that it is true.',
 k:'εἰ + indicative, no ἄν in the apodosis. Translate "if"; "since" only when context makes it plainly true.',
 x:[['Luke 4:3','εἰ υἱὸς εἶ τοῦ θεοῦ, εἰπὲ τῷ λίθῳ τούτῳ','εἰ υἱὸς εἶ τοῦ θεοῦ','if you are the Son of God, tell this stone …'],
    ['1 Cor 15:13','εἰ δὲ ἀνάστασις νεκρῶν οὐκ ἔστιν, οὐδὲ Χριστὸς ἐγήγερται','εἰ δὲ ἀνάστασις νεκρῶν οὐκ ἔστιν','if there is no resurrection of the dead, then not even Christ has been raised','Paul assumes it only to show its absurdity.'],
    ['Matt 12:27','εἰ ἐγὼ ἐν Βεελζεβοὺλ ἐκβάλλω τὰ δαιμόνια, οἱ υἱοὶ ὑμῶν ἐν τίνι ἐκβάλλουσιν;','εἰ ἐγὼ ἐν Βεελζεβοὺλ ἐκβάλλω','if I cast out demons by Beelzebul, by whom do your sons cast them out?']]});

C('cond', {g:'Classes', n:'Second Class Condition', a:'contrary to fact', c:1,
 d:'εἰ + past-tense indicative in the protasis; ἄν + past-tense indicative in the apodosis. The condition is presented as untrue. Imperfect = present time; aorist/pluperfect = past time.',
 k:'εἰ + secondary tense … ἄν + secondary tense: "if … were, … would".',
 x:[['Luke 7:39','οὗτος εἰ ἦν προφήτης, ἐγίνωσκεν ἂν τίς καὶ ποταπὴ ἡ γυνή','εἰ ἦν προφήτης','if this man were a prophet, he would know who and what sort of woman this is','Present contrary to fact.'],
    ['1 Cor 2:8','εἰ γὰρ ἔγνωσαν, οὐκ ἂν τὸν κύριον τῆς δόξης ἐσταύρωσαν','εἰ γὰρ ἔγνωσαν','if they had known, they would not have crucified the Lord of glory','Past contrary to fact.'],
    ['John 5:46','εἰ γὰρ ἐπιστεύετε Μωϋσεῖ, ἐπιστεύετε ἂν ἐμοί','εἰ γὰρ ἐπιστεύετε Μωϋσεῖ','if you believed Moses, you would believe me']]});

C('cond', {g:'Classes', n:'Third Class Condition', c:1,
 d:'ἐάν + subjunctive in the protasis; any mood/tense in the apodosis. Covers a future more probable condition and a present general condition ("whenever, if ever").',
 k:'ἐάν + subjunctive.',
 x:[['1 John 1:9','ἐὰν ὁμολογῶμεν τὰς ἁμαρτίας ἡμῶν, πιστός ἐστιν καὶ δίκαιος','ἐὰν ὁμολογῶμεν','if we confess our sins, he is faithful and just','Present general.'],
    ['Matt 4:9','ταῦτά σοι πάντα δώσω, ἐὰν πεσὼν προσκυνήσῃς μοι','ἐὰν πεσὼν προσκυνήσῃς μοι','I will give you all these if you will fall down and worship me','Future more probable.'],
    ['John 11:9','ἐάν τις περιπατῇ ἐν τῇ ἡμέρᾳ, οὐ προσκόπτει','ἐάν τις περιπατῇ','if anyone walks in the day, he does not stumble']]});

C('cond', {g:'Classes', n:'Fourth Class Condition', a:'less probable future',
 d:'εἰ + optative in the protasis, ἄν + optative in the apodosis. A remote possibility. No complete example occurs in the NT.',
 k:'εἰ + optative, or ἄν + optative: "if … should, … would".',
 x:[['1 Pet 3:14','ἀλλʼ εἰ καὶ πάσχοιτε διὰ δικαιοσύνην, μακάριοι','εἰ καὶ πάσχοιτε','but even if you should suffer for righteousness, you would be blessed','Protasis only.'],
    ['Acts 17:18','τί ἂν θέλοι ὁ σπερμολόγος οὗτος λέγειν;','ἂν θέλοι','what would this babbler wish to say?','Apodosis only.']]});

S('vol', 'Clauses', 'Commands & prohibitions', 'Future, aorist and present are used for commands and prohibitions. The aorist views the action as a whole (often specific and urgent); the present views it as a process (often general precepts).');

C('vol', {g:'Commands', n:'Future Indicative Command',
 d:'The future indicative as a command, usually in OT quotations; solemn, universal, timeless.',
 k:'"You shall …".',
 x:[['Matt 4:10','κύριον τὸν θεόν σου προσκυνήσεις καὶ αὐτῷ μόνῳ λατρεύσεις','προσκυνήσεις','you shall worship the Lord your God and serve him only']]});

C('vol', {g:'Commands', n:'Aorist Imperative: Ingressive (momentary)',
 d:'A command to begin a specific action, usually a single act, stressing urgency.',
 k:'A specific situation; do it now.',
 x:[['Mark 9:25','ἐγὼ ἐπιτάσσω σοι, ἔξελθε ἐξ αὐτοῦ','ἔξελθε','I command you, come out of him!'],
    ['John 19:6','σταύρωσον σταύρωσον','σταύρωσον','crucify, crucify!']]});

C('vol', {g:'Commands', n:'Aorist Imperative: Pure Ingressive',
 d:'Stresses the beginning of an action that will then continue.',
 k:'"Begin to …", often contrasted with a present imperative.',
 x:[['Rom 6:13','μηδὲ παριστάνετε τὰ μέλη ὑμῶν … ἀλλὰ παραστήσατε ἑαυτοὺς τῷ θεῷ','παραστήσατε','do not go on presenting your members … but present yourselves to God'],
    ['Phil 4:5','τὸ ἐπιεικὲς ὑμῶν γνωσθήτω πᾶσιν ἀνθρώποις','γνωσθήτω','let your gentleness become known to everyone']]});

C('vol', {g:'Commands', n:'Aorist Imperative: Constative',
 d:'A solemn, categorical command: "make this your priority". Often of something already under way.',
 k:'Not "begin to …" — a general but urgent charge.',
 x:[['John 15:4','μείνατε ἐν ἐμοί, κἀγὼ ἐν ὑμῖν','μείνατε','remain in me, and I in you'],
    ['2 Tim 4:2','κήρυξον τὸν λόγον','κήρυξον','preach the word!']]});

C('vol', {g:'Commands', n:'Present Imperative: Ingressive-Progressive',
 d:'A command to begin and keep on doing something, usually in a specific situation.',
 k:'"Begin and continue".',
 x:[['Matt 8:22','ἀκολούθει μοι','ἀκολούθει','follow me (begin and keep following)'],
    ['John 5:8','ἆρον τὸν κράβαττόν σου καὶ περιπάτει','περιπάτει','pick up your mat and walk']]});

C('vol', {g:'Commands', n:'Present Imperative: Customary',
 d:'A general precept: make this your habit.',
 k:'"Continue / make it your practice".',
 x:[['Matt 6:9','οὕτως οὖν προσεύχεσθε ὑμεῖς','προσεύχεσθε','pray then like this'],
    ['Luke 6:35','ἀγαπᾶτε τοὺς ἐχθροὺς ὑμῶν','ἀγαπᾶτε','love your enemies']]});

C('vol', {g:'Commands', n:'Present Imperative: Iterative',
 d:'A command for a repeated act: do it again and again.',
 k:'"Keep on …" (with action verbs).',
 x:[['Matt 7:7','αἰτεῖτε … ζητεῖτε … κρούετε','αἰτεῖτε','keep asking … keep seeking … keep knocking'],
    ['1 Cor 11:28','δοκιμαζέτω δὲ ἄνθρωπος ἑαυτόν','δοκιμαζέτω','let a person examine himself (each time)']]});

C('vol', {g:'Prohibitions', n:'Future Indicative Prohibition',
 d:'οὐ + future indicative: a solemn, universal prohibition.',
 k:'"You shall not …".',
 x:[['Matt 19:18','οὐ φονεύσεις, οὐ μοιχεύσεις, οὐ κλέψεις','οὐ φονεύσεις','you shall not murder, you shall not commit adultery, you shall not steal']]});

C('vol', {g:'Prohibitions', n:'Aorist Subjunctive Prohibition',
 d:'μή + aorist subjunctive forbids the action as a whole, usually in a specific situation; often with an ingressive flavor ("don’t start").',
 k:'μή + aorist subjunctive.',
 x:[['Matt 6:13','μὴ εἰσενέγκῃς ἡμᾶς εἰς πειρασμόν','μὴ εἰσενέγκῃς','do not lead us into temptation'],
    ['2 Thess 3:13','μὴ ἐγκακήσητε καλοποιοῦντες','μὴ ἐγκακήσητε','do not grow weary in doing good']]});

C('vol', {g:'Prohibitions', n:'Present Imperative Prohibition: Cessation',
 d:'μή + present imperative calling for an action already in progress to stop.',
 k:'Context shows the action is under way: "stop …".',
 x:[['Matt 19:14','μὴ κωλύετε αὐτὰ ἐλθεῖν πρός με','μὴ κωλύετε','stop hindering them from coming to me'],
    ['Rev 5:5','μὴ κλαῖε','μὴ κλαῖε','stop weeping'],
    ['Luke 1:30','μὴ φοβοῦ, Μαριάμ','μὴ φοβοῦ','do not be afraid, Mary']]});

C('vol', {g:'Prohibitions', n:'Present Imperative Prohibition: General Precept',
 d:'μή + present imperative as a standing rule; says nothing about whether the action is already happening.',
 k:'A general moral rule: "never …".',
 x:[['Eph 6:4','οἱ πατέρες, μὴ παροργίζετε τὰ τέκνα ὑμῶν','μὴ παροργίζετε','fathers, do not provoke your children to anger'],
    ['1 Cor 14:39','τὸ λαλεῖν μὴ κωλύετε γλώσσαις','μὴ κωλύετε','do not forbid speaking in tongues']]});
