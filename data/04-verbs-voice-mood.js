/* Part II — Person & number, voice, mood */

S('pn', 'Verbs', 'Person & number', 'Verbs normally agree with their subjects. The interesting cases are when they don’t seem to: neuter plurals, compound subjects, and the shifting scope of “we” and “they”.');

C('pn', {g:'Person', n:'Editorial We', a:'epistolary plural',
 d:'A writer uses "we" to mean simply "I".',
 k:'Context shows only the author is in view.',
 x:[['Rom 1:5','διʼ οὗ ἐλάβομεν χάριν καὶ ἀποστολήν','ἐλάβομεν','through whom we (= I) received grace and apostleship'],
    ['2 Cor 10:13','ἡμεῖς δὲ οὐκ εἰς τὰ ἄμετρα καυχησόμεθα','καυχησόμεθα','we will not boast beyond limits']]});

C('pn', {g:'Person', n:'Inclusive We', a:'literary plural', c:1,
 d:'"We" includes the speaker and the audience.',
 k:'"We" = I and you (all of us).',
 x:[['Rom 5:1','εἰρήνην ἔχομεν πρὸς τὸν θεόν','ἔχομεν','we have peace with God'],
    ['Jas 3:2','πολλὰ γὰρ πταίομεν ἅπαντες','πταίομεν','for we all stumble in many ways']]});

C('pn', {g:'Person', n:'Exclusive We', c:1,
 d:'"We" includes the speaker and his associates but not the audience.',
 k:'"We" stands in contrast to "you".',
 x:[['1 Cor 4:10','ἡμεῖς μωροὶ διὰ Χριστόν, ὑμεῖς δὲ φρόνιμοι ἐν Χριστῷ','ἡμεῖς','we are fools for Christ, but you are wise in Christ']]});

C('pn', {g:'Number', n:'Neuter Plural Subject with Singular Verb', c:1,
 d:'Neuter plural subjects often take a singular verb, the plural being thought of as a collective whole.',
 k:'Neuter plural subject + 3rd singular verb.',
 x:[['Mark 4:4','ἦλθεν τὰ πετεινὰ καὶ κατέφαγεν αὐτό','ἦλθεν','the birds came and devoured it'],
    ['2 Cor 5:17','τὰ ἀρχαῖα παρῆλθεν','παρῆλθεν','the old things have passed away']]});

C('pn', {g:'Number', n:'Compound Subject with Singular Verb', c:1,
 d:'Two or more subjects take a singular verb, usually agreeing with the nearest, and often focusing on the first.',
 k:'Subjects joined by καί, but a singular verb.',
 x:[['John 2:2','ἐκλήθη δὲ καὶ ὁ Ἰησοῦς καὶ οἱ μαθηταὶ αὐτοῦ εἰς τὸν γάμον','ἐκλήθη','Jesus and his disciples were invited to the wedding','The stress falls on Jesus; the disciples come along.']]});

C('pn', {g:'Number', n:'Indefinite Plural', a:'they = someone',
 d:'A third person plural with no stated subject, meaning "people, someone"; sometimes a reverent way to refer to God.',
 k:'"They" with no antecedent: try "people" or a passive.',
 x:[['Matt 7:16','μήτι συλλέγουσιν ἀπὸ ἀκανθῶν σταφυλάς','συλλέγουσιν','do people gather grapes from thorns?'],
    ['Luke 12:20','ταύτῃ τῇ νυκτὶ τὴν ψυχήν σου ἀπαιτοῦσιν ἀπὸ σοῦ','ἀπαιτοῦσιν','this night your soul is required of you']]});

S('voice', 'Verbs', 'Voice', 'Voice shows how the subject relates to the action: doing it (active), acted upon (passive), or involved in it in its own interest (middle). Don’t over-read the middle.');

C('voice', {g:'Active', n:'Simple Active', c:1,
 d:'The subject performs the action.',
 k:'The ordinary active: the subject does it.',
 x:[['Mark 4:2','ἐδίδασκεν αὐτοὺς ἐν παραβολαῖς πολλά','ἐδίδασκεν','he was teaching them many things in parables']]});

C('voice', {g:'Active', n:'Causative Active', a:'ergative active', c:1,
 d:'The subject is the ultimate source of the action but does not do it directly: he causes it to be done.',
 k:'Rephrase "had someone do it" or "caused it to happen".',
 x:[['John 19:1','ἔλαβεν ὁ Πιλᾶτος τὸν Ἰησοῦν καὶ ἐμαστίγωσεν','ἐμαστίγωσεν','Pilate took Jesus and had him flogged'],
    ['Matt 5:45','τὸν ἥλιον αὐτοῦ ἀνατέλλει ἐπὶ πονηροὺς καὶ ἀγαθούς','ἀνατέλλει','he causes his sun to rise on the evil and the good']]});

C('voice', {g:'Active', n:'Stative Active', c:1,
 d:'The subject exists in a state rather than doing an action: equative verbs and stative verbs ("I am rich", "love is patient").',
 k:'Translate "is / be + adjective".',
 x:[['John 1:1','ἐν ἀρχῇ ἦν ὁ λόγος','ἦν','in the beginning was the Word'],
    ['1 Cor 13:4','ἡ ἀγάπη μακροθυμεῖ','μακροθυμεῖ','love is patient']]});

C('voice', {g:'Active', n:'Reflexive Active', c:1,
 d:'An active verb with a reflexive pronoun as object: the subject acts on itself (the Koine replacement for the direct middle).',
 k:'Active verb + ἑαυτόν / σεαυτόν.',
 x:[['Mark 15:30','σῶσον σεαυτόν','σῶσον','save yourself'],
    ['Rev 19:7','ἡ γυνὴ αὐτοῦ ἡτοίμασεν ἑαυτήν','ἡτοίμασεν','his bride has made herself ready']]});

C('voice', {g:'Middle', n:'Direct Middle', a:'reflexive middle', ab:1,
 d:'The subject acts directly on itself. Rare in the NT, mostly with verbs of dressing or similar.',
 k:'Verb + "self" as direct object; check it is not deponent.',
 x:[['Matt 27:5','ἀπελθὼν ἀπήγξατο','ἀπήγξατο','he went away and hanged himself'],
    ['Acts 12:21','ὁ Ἡρῴδης ἐνδυσάμενος ἐσθῆτα βασιλικήν','ἐνδυσάμενος','Herod, having clothed himself in royal robes']]});

C('voice', {g:'Middle', n:'Indirect Middle', a:'benefactive, intensive, dynamic middle', c:1,
 d:'The subject acts for itself, by itself, or with special interest in the action — the most common true middle.',
 k:'Try "for himself" or extra stress on the subject.',
 x:[['Eph 1:4','ἐξελέξατο ἡμᾶς ἐν αὐτῷ','ἐξελέξατο','he chose us [for himself] in him'],
    ['Eph 5:16','ἐξαγοραζόμενοι τὸν καιρόν','ἐξαγοραζόμενοι','redeeming the time [for yourselves]'],
    ['1 Cor 13:8','εἴτε γλῶσσαι, παύσονται','παύσονται','tongues will cease [of themselves]','Debated: the middle may just be lexical.']]});

C('voice', {g:'Middle', n:'Permissive Middle',
 d:'The subject allows something to be done to or for itself.',
 k:'"Let yourself be …" / "get yourself …".',
 x:[['Acts 22:16','ἀναστὰς βάπτισαι καὶ ἀπόλουσαι τὰς ἁμαρτίας σου','βάπτισαι','get up, be baptized and wash away your sins'],
    ['1 Cor 10:2','πάντες εἰς τὸν Μωϋσῆν ἐβαπτίσαντο','ἐβαπτίσαντο','all got themselves baptized into Moses']]});

C('voice', {g:'Middle', n:'Deponent Middle', c:1,
 d:'A verb with middle form but active meaning and no active form in use (ἔρχομαι, πορεύομαι, ἀποκρίνομαι).',
 k:'Middle form, active sense, no active form exists.',
 x:[['Matt 8:9','λέγω τούτῳ· πορεύθητι, καὶ πορεύεται, καὶ ἄλλῳ· ἔρχου, καὶ ἔρχεται','ἔρχεται','I say to this one, "Go," and he goes, and to another, "Come," and he comes'],
    ['John 6:37','τὸν ἐρχόμενον πρὸς ἐμὲ οὐ μὴ ἐκβάλω ἔξω','ἐρχόμενον','whoever comes to me I will never cast out']]});

C('voice', {g:'Passive', n:'Simple Passive', c:1,
 d:'The subject receives the action. An agent may be named (ὑπό ultimate, διά intermediate, dative/ἐν impersonal means) or left unsaid.',
 k:'Ordinary passive meaning: the subject is acted upon.',
 x:[['Rom 5:1','δικαιωθέντες οὖν ἐκ πίστεως','δικαιωθέντες','therefore, having been justified by faith'],
    ['Heb 3:4','πᾶς γὰρ οἶκος κατασκευάζεται ὑπό τινος','κατασκευάζεται','every house is built by someone']]});

C('voice', {g:'Passive', n:'Deponent Passive', c:1,
 d:'A verb with passive form but active meaning (often aorist passive forms such as ἀπεκρίθη, ἐφοβήθη).',
 k:'Passive form, active (or intransitive) sense.',
 x:[['Matt 2:22','ἐφοβήθη ἐκεῖ ἀπελθεῖν','ἐφοβήθη','he was afraid to go there'],
    ['John 1:48','ἀπεκρίθη Ἰησοῦς καὶ εἶπεν αὐτῷ','ἀπεκρίθη','Jesus answered and said to him']]});

C('voice', {g:'Passive', n:'Passive with an Accusative Object',
 d:'A passive verb still takes an accusative — the retained object of a double-accusative verb.',
 k:'Passive form + an accusative of the thing.',
 x:[['Luke 7:29','βαπτισθέντες τὸ βάπτισμα Ἰωάννου','τὸ βάπτισμα','having been baptized with the baptism of John']]});

S('ind', 'Verbs', 'Indicative mood', 'The mood of presented reality: assertions, real questions, conditions assumed for argument, and statements after ὅτι.');

C('ind', {g:'Uses', n:'Declarative Indicative', c:1,
 d:'The indicative presents a statement as a fact (from the speaker’s portrayal).',
 k:'A plain statement.',
 x:[['Mark 4:3','ἐξῆλθεν ὁ σπείρων σπεῖραι','ἐξῆλθεν','a sower went out to sow'],
    ['Rom 3:21','χωρὶς νόμου δικαιοσύνη θεοῦ πεφανέρωται','πεφανέρωται','apart from the law the righteousness of God has been revealed']]});

C('ind', {g:'Uses', n:'Interrogative Indicative', c:1,
 d:'The indicative asks a question expecting a factual (declarative) answer.',
 k:'A question that asks for information.',
 x:[['Matt 27:11','σὺ εἶ ὁ βασιλεὺς τῶν Ἰουδαίων;','εἶ','are you the king of the Jews?'],
    ['John 1:38','τί ζητεῖτε;','ζητεῖτε','what are you looking for?']]});

C('ind', {g:'Uses', n:'Conditional Indicative', c:1,
 d:'The indicative in the protasis of first- and second-class conditions.',
 k:'εἰ + indicative.',
 x:[['Matt 12:27','εἰ ἐγὼ ἐν Βεελζεβοὺλ ἐκβάλλω τὰ δαιμόνια','ἐκβάλλω','if I cast out demons by Beelzebul','First class.'],
    ['1 Cor 2:8','εἰ γὰρ ἔγνωσαν, οὐκ ἂν τὸν κύριον τῆς δόξης ἐσταύρωσαν','ἔγνωσαν','for if they had known, they would not have crucified the Lord of glory','Second class.']]});

C('ind', {g:'Uses', n:'Potential Indicative', c:1,
 d:'The indicative with verbs of obligation, wish or desire (δεῖ, ὀφείλω, βούλομαι, θέλω), followed by an infinitive. The mood carries the potentiality.',
 k:'δεῖ / ὀφείλω / βούλομαι + infinitive.',
 x:[['Acts 4:12','ἐν ᾧ δεῖ σωθῆναι ἡμᾶς','δεῖ','by which we must be saved'],
    ['1 Tim 2:8','βούλομαι οὖν προσεύχεσθαι τοὺς ἄνδρας','βούλομαι','I want the men to pray']]});

C('ind', {g:'Uses', n:'Cohortative Indicative', a:'command, volitive indicative',
 d:'The future indicative used for a command, usually in OT quotations; solemn and universal.',
 k:'Future indicative with imperatival force: "you shall …".',
 x:[['Matt 19:18','οὐ φονεύσεις, οὐ μοιχεύσεις','φονεύσεις','you shall not murder, you shall not commit adultery'],
    ['1 Pet 1:16','ἅγιοι ἔσεσθε, ὅτι ἐγὼ ἅγιός εἰμι','ἔσεσθε','you shall be holy, for I am holy']]});

C('ind', {g:'Indicative with ὅτι', n:'Direct Discourse (Recitative ὅτι)', c:1,
 d:'ὅτι introduces a direct quotation; treat it as quotation marks.',
 k:'Leave ὅτι untranslated and use quotation marks.',
 x:[['John 6:42','πῶς νῦν λέγει ὅτι ἐκ τοῦ οὐρανοῦ καταβέβηκα;','ὅτι ἐκ τοῦ οὐρανοῦ καταβέβηκα','how can he now say, "I have come down from heaven"?']]});

C('ind', {g:'Indicative with ὅτι', n:'Indirect Discourse (Declarative ὅτι)', c:1,
 d:'ὅτι introduces reported speech or thought after a verb of perception or communication.',
 k:'"That", after say / know / think / hear.',
 x:[['Matt 5:17','μὴ νομίσητε ὅτι ἦλθον καταλῦσαι τὸν νόμον','ὅτι ἦλθον','do not think that I came to abolish the law'],
    ['Mark 2:1','ἠκούσθη ὅτι ἐν οἴκῳ ἐστίν','ὅτι ἐν οἴκῳ ἐστίν','it was heard that he was at home']]});

C('ind', {g:'Indicative with ὅτι', n:'Appositional ὅτι Clause', c:1,
 d:'The ὅτι clause stands in apposition to a noun or pronoun (often τοῦτο).',
 k:'Supply "namely, that".',
 x:[['Rom 6:6','τοῦτο γινώσκοντες ὅτι ὁ παλαιὸς ἡμῶν ἄνθρωπος συνεσταυρώθη','ὅτι ὁ παλαιὸς ἡμῶν ἄνθρωπος συνεσταυρώθη','knowing this, namely, that our old self was crucified with him']]});

C('ind', {g:'Indicative with ὅτι', n:'Epexegetical ὅτι Clause', c:1,
 d:'The ὅτι clause explains or completes a noun, adjective or verb.',
 k:'"That", explaining the content of what precedes.',
 x:[['Rom 5:8','συνίστησιν δὲ τὴν ἑαυτοῦ ἀγάπην εἰς ἡμᾶς ὁ θεός, ὅτι ἔτι ἁμαρτωλῶν ὄντων ἡμῶν Χριστὸς ὑπὲρ ἡμῶν ἀπέθανεν','ὅτι','God shows his love for us in that while we were still sinners Christ died for us']]});

C('ind', {g:'Indicative with ὅτι', n:'Causal ὅτι', c:1,
 d:'ὅτι introduces a reason.',
 k:'"Because, since".',
 x:[['Matt 5:3','μακάριοι οἱ πτωχοὶ τῷ πνεύματι, ὅτι αὐτῶν ἐστιν ἡ βασιλεία τῶν οὐρανῶν','ὅτι','blessed are the poor in spirit, because theirs is the kingdom of heaven'],
    ['Eph 4:25','λαλεῖτε ἀλήθειαν … ὅτι ἐσμὲν ἀλλήλων μέλη','ὅτι','speak the truth … because we are members of one another']]});

S('subj', 'Verbs', 'Subjunctive mood', 'The mood of probability and intention. In main clauses it exhorts, deliberates, negates emphatically and prohibits; in subordinate clauses it follows ἐάν, ἵνα, μή and indefinite relatives and temporals.');

C('subj', {g:'Independent clauses', n:'Hortatory Subjunctive', a:'volitive', c:1,
 d:'A first person (usually plural) subjunctive urging oneself and others to act.',
 k:'"Let us …".',
 x:[['Mark 4:35','διέλθωμεν εἰς τὸ πέραν','διέλθωμεν','let us go across to the other side'],
    ['1 Cor 15:32','φάγωμεν καὶ πίωμεν, αὔριον γὰρ ἀποθνῄσκομεν','φάγωμεν καὶ πίωμεν','let us eat and drink, for tomorrow we die']]});

C('subj', {g:'Independent clauses', n:'Deliberative Subjunctive', a:'dubitative', c:1,
 d:'A real or rhetorical question about what one should do.',
 k:'"Should we …? What should we …?"',
 x:[['Matt 6:31','τί φάγωμεν; ἤ· τί πίωμεν;','φάγωμεν','What should we eat? or What should we drink?'],
    ['Rom 10:14','πῶς δὲ ἀκούσωσιν χωρὶς κηρύσσοντος;','ἀκούσωσιν','how are they to hear without someone preaching?','Rhetorical.']]});

C('subj', {g:'Independent clauses', n:'Emphatic Negation Subjunctive', c:1,
 d:'οὐ μή + aorist subjunctive (sometimes future indicative): the strongest negation in Greek.',
 k:'οὐ μή + subjunctive: "never, by no means".',
 x:[['John 10:28','οὐ μὴ ἀπόλωνται εἰς τὸν αἰῶνα','οὐ μὴ ἀπόλωνται','they will never perish'],
    ['Heb 13:5','οὐ μή σε ἀνῶ οὐδʼ οὐ μή σε ἐγκαταλίπω','οὐ μή σε ἀνῶ','I will never leave you nor ever forsake you']]});

C('subj', {g:'Independent clauses', n:'Prohibitive Subjunctive', c:1,
 d:'μή + aorist subjunctive (second person) forbids an action.',
 k:'μή + aorist subjunctive: "do not …".',
 x:[['John 3:7','μὴ θαυμάσῃς ὅτι εἶπόν σοι','μὴ θαυμάσῃς','do not marvel that I said to you'],
    ['Rev 22:10','μὴ σφραγίσῃς τοὺς λόγους','μὴ σφραγίσῃς','do not seal up the words']]});

C('subj', {g:'Dependent clauses', n:'Subjunctive in Conditional Sentences', c:1,
 d:'ἐάν + subjunctive forms the protasis of a third-class condition.',
 k:'ἐάν + subjunctive.',
 x:[['Matt 4:9','ταῦτά σοι πάντα δώσω, ἐὰν πεσὼν προσκυνήσῃς μοι','προσκυνήσῃς','I will give you all these things if you fall down and worship me'],
    ['John 5:31','ἐὰν ἐγὼ μαρτυρῶ περὶ ἐμαυτοῦ','μαρτυρῶ','if I bear witness about myself']]});

C('subj', {g:'Dependent clauses: ἵνα', n:'Purpose ἵνα Clause', a:'final, telic', c:1,
 d:'ἵνα (or ὅπως) + subjunctive gives the aim of the main verb.',
 k:'"In order that".',
 x:[['1 John 2:1','ταῦτα γράφω ὑμῖν ἵνα μὴ ἁμάρτητε','ἵνα μὴ ἁμάρτητε','I write these things to you so that you may not sin'],
    ['Acts 16:30','τί με δεῖ ποιεῖν ἵνα σωθῶ;','ἵνα σωθῶ','what must I do to be saved?']]});

C('subj', {g:'Dependent clauses: ἵνα', n:'Purpose-Result ἵνα Clause', c:1,
 d:'The ἵνα clause expresses both what was intended and what surely follows — common with God’s purposes.',
 k:'"So that" carrying both intention and outcome.',
 x:[['John 3:16','τὸν υἱὸν τὸν μονογενῆ ἔδωκεν, ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν μὴ ἀπόληται','ἵνα πᾶς ὁ πιστεύων','he gave his only Son, so that everyone who believes in him should not perish'],
    ['Phil 2:9–10','ὁ θεὸς αὐτὸν ὑπερύψωσεν … ἵνα ἐν τῷ ὀνόματι Ἰησοῦ πᾶν γόνυ κάμψῃ','ἵνα ἐν τῷ ὀνόματι Ἰησοῦ','God highly exalted him … so that at the name of Jesus every knee should bow']]});

C('subj', {g:'Dependent clauses: ἵνα', n:'Substantival ἵνα Clause', a:'subfinal', c:1,
 d:'The ἵνα clause functions as a noun: subject, predicate nominative, direct object (often after verbs of asking or commanding), or apposition.',
 k:'Translate "that" or as an infinitive ("to …").',
 x:[['John 4:34','ἐμὸν βρῶμά ἐστιν ἵνα ποιήσω τὸ θέλημα τοῦ πέμψαντός με','ἵνα ποιήσω','my food is to do the will of the one who sent me','Predicate nominative.'],
    ['John 17:3','αὕτη δέ ἐστιν ἡ αἰώνιος ζωὴ ἵνα γινώσκωσιν σέ','ἵνα γινώσκωσιν σέ','this is eternal life, that they know you','Apposition.'],
    ['Luke 4:3','εἰπὲ τῷ λίθῳ τούτῳ ἵνα γένηται ἄρτος','ἵνα γένηται ἄρτος','tell this stone to become bread','Direct object.']]});

C('subj', {g:'Dependent clauses: ἵνα', n:'Complementary ἵνα Clause',
 d:'The ἵνα clause completes a helper verb like θέλω or δύναμαι, standing where a complementary infinitive would.',
 k:'θέλω ἵνα …: translate with an infinitive.',
 x:[['Luke 6:31','καθὼς θέλετε ἵνα ποιῶσιν ὑμῖν οἱ ἄνθρωποι','ἵνα ποιῶσιν','as you wish that people would do to you'],
    ['1 Cor 14:5','θέλω … μᾶλλον δὲ ἵνα προφητεύητε','ἵνα προφητεύητε','I want … even more that you prophesy']]});

C('subj', {g:'Dependent clauses', n:'Subjunctive with Verbs of Fearing',
 d:'μή (or μήπως, μήποτε) + subjunctive after verbs of fearing, warning, watching.',
 k:'"Lest / that … not" after fear, beware, watch.',
 x:[['Luke 21:8','βλέπετε μὴ πλανηθῆτε','μὴ πλανηθῆτε','watch out that you are not led astray'],
    ['Heb 4:1','φοβηθῶμεν οὖν, μήποτε … δοκῇ τις ἐξ ὑμῶν ὑστερηκέναι','δοκῇ','let us fear, lest any of you should seem to have failed to reach it']]});

C('subj', {g:'Dependent clauses', n:'Subjunctive in Indirect Questions',
 d:'An indirect question that retains the deliberative subjunctive of the direct question.',
 k:'"… what to eat / where to lay his head".',
 x:[['Matt 15:32','οὐκ ἔχουσιν τί φάγωσιν','φάγωσιν','they have nothing to eat'],
    ['Luke 9:58','ὁ υἱὸς τοῦ ἀνθρώπου οὐκ ἔχει ποῦ τὴν κεφαλὴν κλίνῃ','κλίνῃ','the Son of Man has nowhere to lay his head']]});

C('subj', {g:'Dependent clauses', n:'Subjunctive in Indefinite Relative Clause', c:1,
 d:'ὅς ἄν / ὅστις ἐάν + subjunctive: a generic or uncertain referent ("whoever").',
 k:'Relative pronoun + ἄν/ἐάν + subjunctive.',
 x:[['John 4:14','ὃς δʼ ἂν πίῃ ἐκ τοῦ ὕδατος','πίῃ','but whoever drinks of the water'],
    ['Gal 5:10','ὅστις ἐὰν ᾖ','ᾖ','whoever he may be']]});

C('subj', {g:'Dependent clauses', n:'Subjunctive in Indefinite Temporal Clause', c:1,
 d:'A temporal conjunction (ὅταν, ἕως, ἄχρι οὗ) + subjunctive: the time is future or indefinite.',
 k:'"Whenever / until" + subjunctive.',
 x:[['Matt 5:11','μακάριοί ἐστε ὅταν ὀνειδίσωσιν ὑμᾶς','ὀνειδίσωσιν','blessed are you whenever people insult you'],
    ['1 Cor 11:26','τὸν θάνατον τοῦ κυρίου καταγγέλλετε ἄχρι οὗ ἔλθῃ','ἔλθῃ','you proclaim the Lord’s death until he comes']]});

S('impv', 'Verbs', 'Optative & imperative', 'The optative is rare and mostly expresses a wish (μὴ γένοιτο). The imperative commands, forbids, requests — and occasionally states a condition.');

C('impv', {g:'Optative', n:'Voluntative Optative', a:'optative of obtainable wish; volitive', c:1,
 d:'The optative in an independent clause expressing a wish or prayer; includes Paul’s μὴ γένοιτο.',
 k:'"May it be …" / "Certainly not!".',
 x:[['Rom 3:3–4','μὴ γένοιτο','γένοιτο','May it never be!'],
    ['2 Tim 1:16','δῴη ἔλεος ὁ κύριος τῷ Ὀνησιφόρου οἴκῳ','δῴη','may the Lord grant mercy to the household of Onesiphorus']]});

C('impv', {g:'Imperative', n:'Command', c:1,
 d:'The imperative directing someone to act — usually a superior to an inferior.',
 k:'A direct order.',
 x:[['Mark 2:14','ἀκολούθει μοι','ἀκολούθει','follow me'],
    ['Jas 1:5','αἰτείτω παρὰ τοῦ διδόντος θεοῦ','αἰτείτω','let him ask God, who gives']]});

C('impv', {g:'Imperative', n:'Prohibition', c:1,
 d:'μή + imperative (normally present) forbids an action.',
 k:'μή + imperative.',
 x:[['Mark 5:36','μὴ φοβοῦ, μόνον πίστευε','μὴ φοβοῦ','do not be afraid; only believe'],
    ['Rom 6:12','μὴ οὖν βασιλευέτω ἡ ἁμαρτία ἐν τῷ θνητῷ ὑμῶν σώματι','μὴ … βασιλευέτω','do not let sin reign in your mortal body']]});

C('impv', {g:'Imperative', n:'Request', a:'entreaty, polite command', c:1,
 d:'The imperative addressed to a superior (often God in prayer) as a request.',
 k:'Inferior to superior: "please …".',
 x:[['Matt 6:10–11','ἐλθέτω ἡ βασιλεία σου … τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ἡμῖν σήμερον','δὸς','your kingdom come … give us today our daily bread'],
    ['2 Cor 5:20','δεόμεθα ὑπὲρ Χριστοῦ, καταλλάγητε τῷ θεῷ','καταλλάγητε','we implore you on behalf of Christ: be reconciled to God']]});

C('impv', {g:'Imperative', n:'Conditional Imperative',
 d:'An imperative followed by καί + future indicative, functioning as the protasis of a condition — though the command is still meant.',
 k:'Imperative + καί + future: read "if you …, then …".',
 x:[['Matt 7:7','αἰτεῖτε καὶ δοθήσεται ὑμῖν','αἰτεῖτε','ask, and it will be given to you'],
    ['Jas 4:7','ἀντίστητε τῷ διαβόλῳ, καὶ φεύξεται ἀφʼ ὑμῶν','ἀντίστητε','resist the devil, and he will flee from you']]});
