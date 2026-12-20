/* Part I — The cases. Category names follow Wallace, The Basics of New Testament Syntax.
   Definitions and notes are written for this trainer; Greek text follows the standard critical text.
   x: [reference, Greek, highlighted words, English, optional note] */

S('nom', 'Nouns', 'Nominative', 'The naming case. Most nominatives are subjects; the rest either restate something already in the nominative or stand outside the grammar of the sentence.');

C('nom', {g:'Primary uses', n:'Subject', c:1,
 d:'The nominative word is the subject of a finite verb, stated or implied. With active verbs it does the acting, with passive verbs it is acted on.',
 k:'Ask who or what does the verb (or is described by it).',
 x:[['John 3:16','ἠγάπησεν ὁ θεὸς τὸν κόσμον','ὁ θεὸς','God loved the world'],
    ['Rom 6:4','ἠγέρθη Χριστὸς ἐκ νεκρῶν','Χριστὸς','Christ was raised from the dead']]});

C('nom', {g:'Primary uses', n:'Predicate Nominative', c:1,
 d:'A nominative joined to the subject by an equative verb (εἰμί, γίνομαι, ὑπάρχω, or a passive of naming/finding). Usually it names the larger class the subject belongs to.',
 k:'Look for an equative verb and two nominatives; the subject is the more definite one (pronoun > article or proper name > anarthrous noun).',
 x:[['John 4:24','πνεῦμα ὁ θεός','πνεῦμα','God is spirit','θεός has the article, so it is the subject.'],
    ['Matt 3:17','οὗτός ἐστιν ὁ υἱός μου ὁ ἀγαπητός','ὁ υἱός μου','This is my beloved Son','The pronoun οὗτος outranks the articular noun as subject.'],
    ['Jas 5:17','Ἠλίας ἄνθρωπος ἦν','ἄνθρωπος','Elijah was a man']]});

C('nom', {g:'Primary uses', n:'Nominative in Simple Apposition', c:1,
 d:'A nominative placed beside another nominative to rename or further identify it, with no verb between them.',
 k:'The two words sit side by side, share case, and refer to the same person or thing.',
 x:[['Matt 3:1','παραγίνεται Ἰωάννης ὁ βαπτιστὴς κηρύσσων','ὁ βαπτιστὴς','John the Baptist came preaching'],
    ['Rev 1:5','ὁ μάρτυς ὁ πιστός, ὁ πρωτότοκος τῶν νεκρῶν','ὁ πρωτότοκος','the faithful witness, the firstborn of the dead']]});

C('nom', {g:'Grammatically independent uses', n:'Nominative Absolute', c:1,
 d:'An independent nominative that is not part of any sentence: titles, salutations, greetings and headings.',
 k:'There is no sentence for it to belong to — it heads a book, letter or section.',
 x:[['Rom 1:1','Παῦλος δοῦλος Χριστοῦ Ἰησοῦ','Παῦλος','Paul, a slave of Christ Jesus','Opening salutation.'],
    ['Rev 1:1','Ἀποκάλυψις Ἰησοῦ Χριστοῦ','Ἀποκάλυψις','The revelation of Jesus Christ','Book title.']]});

C('nom', {g:'Grammatically independent uses', n:'Nominativus Pendens (Pendent Nominative)', c:1,
 d:'The logical subject is put first in the nominative, and the sentence then carries on with a different construction, picking it up with a pronoun in another case.',
 k:'A nominative "hangs" at the front, then a resumptive pronoun in an oblique case refers back to it.',
 x:[['Rev 3:12','ὁ νικῶν ποιήσω αὐτὸν στῦλον','ὁ νικῶν','the one who overcomes — I will make him a pillar','αὐτόν resumes the hanging nominative.'],
    ['Acts 7:40','ὁ γὰρ Μωϋσῆς οὗτος … οὐκ οἴδαμεν τί ἐγένετο αὐτῷ','ὁ γὰρ Μωϋσῆς οὗτος','as for this Moses … we do not know what has happened to him']]});

C('nom', {g:'Grammatically independent uses', n:'Parenthetic Nominative', c:1,
 d:'The subject of a clause dropped into another sentence, interrupting it with an explanatory aside.',
 k:'It belongs to a parenthesis (often with ὄνομα, "whose name was …").',
 x:[['John 1:6','ἐγένετο ἄνθρωπος ἀπεσταλμένος παρὰ θεοῦ, ὄνομα αὐτῷ Ἰωάννης','ὄνομα','There came a man sent from God — his name was John']]});

C('nom', {g:'Grammatically independent uses', n:'Nominative for Vocative', c:1,
 d:'A nominative form used for direct address. Common with nouns whose vocative is identical to the nominative, and with articular nouns (Semitic influence).',
 k:'Someone is being spoken to, but the form is nominative (often with the article).',
 x:[['Luke 8:54','ἡ παῖς, ἔγειρε','ἡ παῖς','Child, get up!'],
    ['John 20:28','ὁ κύριός μου καὶ ὁ θεός μου','ὁ κύριός μου καὶ ὁ θεός μου','My Lord and my God!','Thomas addresses Jesus.'],
    ['Heb 1:8','ὁ θρόνος σου ὁ θεὸς εἰς τὸν αἰῶνα τοῦ αἰῶνος','ὁ θεὸς','Your throne, O God, is forever and ever']]});

C('nom', {g:'Grammatically independent uses', n:'Nominative of Exclamation',
 d:'A nominative used in an exclamation with no grammatical tie to the rest of the sentence.',
 k:'An outburst: "O …!", "What a …!"',
 x:[['Rom 7:24','ταλαίπωρος ἐγὼ ἄνθρωπος','ταλαίπωρος … ἄνθρωπος','Wretched man that I am!'],
    ['Rom 11:33','ὦ βάθος πλούτου καὶ σοφίας καὶ γνώσεως θεοῦ','βάθος','O the depth of the riches and wisdom and knowledge of God!']]});

S('voc', 'Nouns', 'Vocative', 'The case of direct address. The question is not whether someone is addressed but how: plainly, with ὦ, or with an appositional phrase.');

C('voc', {g:'Direct address', n:'Simple Address', c:1,
 d:'The vocative used without ὦ: ordinary, unmarked address.',
 k:'Vocative form, no ὦ.',
 x:[['Matt 9:22','θάρσει, θύγατερ· ἡ πίστις σου σέσωκέν σε','θύγατερ','Take heart, daughter! Your faith has made you well'],
    ['Heb 1:10','σὺ κατʼ ἀρχάς, κύριε, τὴν γῆν ἐθεμελίωσας','κύριε','You, Lord, laid the foundation of the earth in the beginning']]});

C('voc', {g:'Direct address', n:'Emphatic (or Emotional) Address',
 d:'The vocative preceded by ὦ, which in the NT normally adds feeling — rebuke, wonder or pathos.',
 k:'ὦ + vocative.',
 x:[['Matt 15:28','ὦ γύναι, μεγάλη σου ἡ πίστις','ὦ γύναι','O woman, great is your faith!'],
    ['Jas 2:20','θέλεις δὲ γνῶναι, ὦ ἄνθρωπε κενέ','ὦ ἄνθρωπε κενέ','Do you want to know, you empty fellow …?']]});

C('voc', {g:'Apposition', n:'Vocative in Apposition',
 d:'A vocative standing beside another vocative (or a nominative for vocative) to describe the same addressee.',
 k:'Two terms of address for the same person, side by side.',
 x:[['Acts 1:24','σὺ κύριε καρδιογνῶστα πάντων','καρδιογνῶστα','You, Lord, who know the hearts of all'],
    ['Rev 22:20','ἀμήν, ἔρχου κύριε Ἰησοῦ','Ἰησοῦ','Amen. Come, Lord Jesus!']]});

S('gen', 'Nouns', 'Genitive', 'The most elastic case. Most uses are adjectival (they describe a noun); others are ablatival (separation, source, comparison), verbal (with a noun of action) or adverbial. The usual trick is to replace "of" with a more precise gloss.');

C('gen', {g:'Adjectival', n:'Descriptive Genitive', ab:1, a:'“Aporetic” genitive',
 d:'The genitive describes the head noun in a loose way. It is the catch-all, used only when no more specific category fits.',
 k:'Replace "of" with "characterized by" or "described by" — and use it as a last resort.',
 x:[['John 2:16','μὴ ποιεῖτε τὸν οἶκον τοῦ πατρός μου οἶκον ἐμπορίου','ἐμπορίου','Stop making my Father’s house a house of trade'],
    ['2 Cor 6:2','ἐν ἡμέρᾳ σωτηρίας','σωτηρίας','in the day of salvation','Not "saving day": the day characterized by salvation.']]});

C('gen', {g:'Adjectival', n:'Possessive Genitive', c:1,
 d:'The genitive owns the thing it modifies.',
 k:'Replace "of" with "belonging to" or "possessed by".',
 x:[['Matt 26:51','ἀφεῖλεν αὐτοῦ τὸ ὠτίον','αὐτοῦ','he cut off his ear'],
    ['John 20:28','ὁ κύριός μου καὶ ὁ θεός μου','μου','my Lord and my God']]});

C('gen', {g:'Adjectival', n:'Genitive of Relationship',
 d:'The genitive names a family member (usually) of the person in the head noun; the relationship word itself is often left out.',
 k:'Supply "son of / daughter of / mother of / wife of".',
 x:[['John 21:15','Σίμων Ἰωάννου','Ἰωάννου','Simon, son of John'],
    ['Luke 24:10','Μαρία ἡ Ἰακώβου','ἡ Ἰακώβου','Mary the mother of James']]});

C('gen', {g:'Adjectival', n:'Partitive Genitive', a:'“Wholative” genitive', c:1,
 d:'The genitive names the whole; the head noun is a part of it.',
 k:'Replace "of" with "which is a part of".',
 x:[['Luke 19:8','τὰ ἡμίσιά μου τῶν ὑπαρχόντων','τῶν ὑπαρχόντων','half of my possessions'],
    ['Rom 15:26','τοὺς πτωχοὺς τῶν ἁγίων','τῶν ἁγίων','the poor among the saints']]});

C('gen', {g:'Adjectival', n:'Attributive Genitive', a:'Hebrew genitive; genitive of quality', c:1,
 d:'The genitive expresses a quality of the head noun, much like an adjective (a Semitic idiom).',
 k:'Turn the genitive into an adjective describing the head noun: "body of sin" = "sinful body".',
 x:[['Rom 6:6','τὸ σῶμα τῆς ἁμαρτίας','τῆς ἁμαρτίας','the body of sin (= the sinful body)'],
    ['Jas 2:4','ἐγένεσθε κριταὶ διαλογισμῶν πονηρῶν','διαλογισμῶν πονηρῶν','you became judges with evil thoughts (= evil-minded judges)']]});

C('gen', {g:'Adjectival', n:'Attributed Genitive',
 d:'The reverse of the attributive genitive: the head noun functions like an adjective describing the genitive.',
 k:'Turn the head noun into an adjective modifying the genitive: "newness of life" = "new life".',
 x:[['Rom 6:4','ἐν καινότητι ζωῆς','ζωῆς','in newness of life (= in new life)'],
    ['Phil 1:22','τοῦτό μοι καρπὸς ἔργου','ἔργου','this means fruit of labor (= fruitful labor) for me']]});

C('gen', {g:'Adjectival', n:'Genitive of Material',
 d:'The genitive names the material the head noun is made of.',
 k:'Replace "of" with "made out of" or "consisting of".',
 x:[['Mark 2:21','ἐπίβλημα ῥάκους ἀγνάφου','ῥάκους ἀγνάφου','a patch of unshrunk cloth'],
    ['Rev 18:12','γόμον χρυσοῦ καὶ ἀργύρου','χρυσοῦ καὶ ἀργύρου','a cargo of gold and silver']]});

C('gen', {g:'Adjectival', n:'Genitive of Content',
 d:'The genitive names what the head noun (or a verb of filling) contains.',
 k:'Replace "of" with "full of" or "containing"; with verbs, "filled with".',
 x:[['John 21:8','σύροντες τὸ δίκτυον τῶν ἰχθύων','τῶν ἰχθύων','dragging the net full of fish'],
    ['Acts 2:4','ἐπλήσθησαν πάντες πνεύματος ἁγίου','πνεύματος ἁγίου','all were filled with the Holy Spirit','Verbal genitive of content after a verb of filling.']]});

C('gen', {g:'Adjectival', n:'Genitive in Simple Apposition', c:1,
 d:'A genitive standing beside another genitive in the same case and with the same referent, simply renaming it. Both words are genitive because of the surrounding grammar.',
 k:'Both nouns are genitive and you can insert "who is / namely" without "of".',
 x:[['Matt 2:11','εἶδον τὸ παιδίον μετὰ Μαρίας τῆς μητρὸς αὐτοῦ','τῆς μητρὸς αὐτοῦ','they saw the child with Mary his mother'],
    ['Eph 1:2','ἀπὸ θεοῦ πατρὸς ἡμῶν','πατρὸς ἡμῶν','from God our Father']]});

C('gen', {g:'Adjectival', n:'Genitive of Apposition', a:'Epexegetical genitive; genitive of definition', c:1,
 d:'The genitive names a specific example of the broader category named by the head noun. Unlike simple apposition, the head noun can be in any case.',
 k:'Replace "of" with "which is" or "namely": "sign of circumcision" = "the sign, namely circumcision".',
 x:[['John 2:21','ἔλεγεν περὶ τοῦ ναοῦ τοῦ σώματος αὐτοῦ','τοῦ σώματος αὐτοῦ','he was speaking about the temple of his body (= the temple, which is his body)'],
    ['Rom 4:11','σημεῖον ἔλαβεν περιτομῆς','περιτομῆς','he received the sign of circumcision (= the sign, namely circumcision)']]});

C('gen', {g:'Adjectival', n:'Predicate Genitive',
 d:'A genitive that makes an assertion about another genitive, joined by a genitive participle of an equative verb (often in a genitive absolute).',
 k:'Equative idea, but both sides are genitive.',
 x:[['Rom 5:8','ἔτι ἁμαρτωλῶν ὄντων ἡμῶν','ἁμαρτωλῶν','while we were still sinners'],
    ['Acts 7:58','νεανίου καλουμένου Σαύλου','Σαύλου','a young man named Saul']]});

C('gen', {g:'Adjectival', n:'Genitive of Subordination',
 d:'The genitive names what is under the rule or authority of the head noun.',
 k:'Replace "of" with "over" or "with authority over".',
 x:[['Matt 9:34','ἐν τῷ ἄρχοντι τῶν δαιμονίων','τῶν δαιμονίων','by the ruler over the demons'],
    ['Mark 15:32','ὁ βασιλεὺς Ἰσραήλ','Ἰσραήλ','the king over Israel','Indeclinable name; genitive by function.']]});

C('gen', {g:'Ablatival', n:'Genitive of Separation',
 d:'The genitive names that from which something is separated, usually after verbs or adjectives of separation.',
 k:'Replace "of" with "away from" or "from".',
 x:[['Eph 2:12','ἀπηλλοτριωμένοι τῆς πολιτείας τοῦ Ἰσραήλ','τῆς πολιτείας','alienated from the commonwealth of Israel'],
    ['1 Pet 4:1','πέπαυται ἁμαρτίας','ἁμαρτίας','he has ceased from sin']]});

C('gen', {g:'Ablatival', n:'Genitive of Source (or Origin)',
 d:'The genitive names the source from which the head noun comes or derives.',
 k:'Replace "of" with "out of", "derived from" or "dependent on".',
 x:[['2 Cor 3:3','ἐστὲ ἐπιστολὴ Χριστοῦ','Χριστοῦ','you are a letter from Christ'],
    ['Rom 10:3','ἀγνοοῦντες τὴν τοῦ θεοῦ δικαιοσύνην','τοῦ θεοῦ','not knowing the righteousness that comes from God']]});

C('gen', {g:'Ablatival', n:'Genitive of Comparison', c:1,
 d:'After a comparative adjective or adverb, the genitive names the thing compared.',
 k:'Insert "than" before the genitive; look for a comparative word.',
 x:[['Matt 6:25','οὐχὶ ἡ ψυχὴ πλεῖόν ἐστιν τῆς τροφῆς','τῆς τροφῆς','Is not life more than food?'],
    ['Heb 1:4','κρείττων γενόμενος τῶν ἀγγέλων','τῶν ἀγγέλων','having become better than the angels']]});

C('gen', {g:'Verbal (with a noun of action)', n:'Subjective Genitive', c:1,
 d:'The head noun expresses an action, and the genitive is the one who performs it.',
 k:'Turn the head noun into a verb: the genitive becomes its subject ("the coming of the Son" = "the Son comes").',
 x:[['Matt 24:27','οὕτως ἔσται ἡ παρουσία τοῦ υἱοῦ τοῦ ἀνθρώπου','τοῦ υἱοῦ τοῦ ἀνθρώπου','so will the coming of the Son of Man be'],
    ['Mark 14:59','οὐδὲ οὕτως ἴση ἦν ἡ μαρτυρία αὐτῶν','αὐτῶν','not even so did their testimony agree (= they testified)']]});

C('gen', {g:'Verbal (with a noun of action)', n:'Objective Genitive', c:1,
 d:'The head noun expresses an action, and the genitive receives it.',
 k:'Turn the head noun into a verb: the genitive becomes its direct object ("blasphemy of the Spirit" = "they blaspheme the Spirit").',
 x:[['Matt 12:31','ἡ δὲ τοῦ πνεύματος βλασφημία οὐκ ἀφεθήσεται','τοῦ πνεύματος','but blasphemy against the Spirit will not be forgiven'],
    ['Luke 11:42','παρέρχεσθε τὴν κρίσιν καὶ τὴν ἀγάπην τοῦ θεοῦ','τοῦ θεοῦ','you neglect justice and the love of God (= loving God)']]});

C('gen', {g:'Verbal (with a noun of action)', n:'Plenary Genitive',
 d:'The genitive is both subjective and objective at once; the author intends both ideas.',
 k:'Both the subjective and the objective reading make good sense together, and the context supports both.',
 x:[['2 Cor 5:14','ἡ γὰρ ἀγάπη τοῦ Χριστοῦ συνέχει ἡμᾶς','τοῦ Χριστοῦ','for the love of Christ controls us','Christ’s love for us, which produces our love for him.']]});

C('gen', {g:'Adverbial', n:'Genitive of Time', c:1,
 d:'The genitive expresses the kind of time, or time within which something happens.',
 k:'Supply "during" or "within".',
 x:[['John 3:2','οὗτος ἦλθεν πρὸς αὐτὸν νυκτός','νυκτός','he came to him at night (during the night)'],
    ['Luke 18:12','νηστεύω δὶς τοῦ σαββάτου','τοῦ σαββάτου','I fast twice a week (within the week)']]});

C('gen', {g:'Adverbial', n:'Genitive of Means',
 d:'The genitive names the impersonal means by which the verbal idea is done. Rare.',
 k:'Supply "by" or "by means of".',
 x:[['Jas 1:13','ὁ γὰρ θεὸς ἀπείραστός ἐστιν κακῶν','κακῶν','for God cannot be tempted by evil'],
    ['Rom 4:11','τῆς δικαιοσύνης τῆς πίστεως','τῆς πίστεως','the righteousness by faith']]});

C('gen', {g:'Adverbial', n:'Genitive of Agency',
 d:'The genitive names the personal agent, usually with a verbal adjective or passive participle. Rare.',
 k:'Supply "by" and check that the genitive is a person doing the action.',
 x:[['Rom 8:33','τίς ἐγκαλέσει κατὰ ἐκλεκτῶν θεοῦ','θεοῦ','Who will bring a charge against those chosen by God?'],
    ['John 6:45','ἔσονται πάντες διδακτοὶ θεοῦ','θεοῦ','they will all be taught by God']]});

C('gen', {g:'Adverbial', n:'Genitive Absolute', c:1,
 d:'A genitive noun or pronoun plus a genitive participle, grammatically unconnected to the main clause, giving its circumstances (usually temporal).',
 k:'Genitive participle at the start of a sentence whose subject differs from the main clause.',
 x:[['Matt 9:18','ταῦτα αὐτοῦ λαλοῦντος αὐτοῖς, ἰδοὺ ἄρχων εἷς ἐλθὼν προσεκύνει αὐτῷ','αὐτοῦ λαλοῦντος','while he was saying these things to them, a ruler came and knelt before him'],
    ['Matt 1:20','ταῦτα δὲ αὐτοῦ ἐνθυμηθέντος ἰδοὺ ἄγγελος κυρίου … ἐφάνη αὐτῷ','αὐτοῦ ἐνθυμηθέντος','as he considered these things, an angel of the Lord appeared to him']]});

C('gen', {g:'Adverbial', n:'Genitive of Reference',
 d:'The genitive limits an adjective (rarely a noun): the adjective is true with reference to the genitive.',
 k:'Supply "with reference to".',
 x:[['Heb 3:12','καρδία πονηρὰ ἀπιστίας','ἀπιστίας','an evil heart with respect to unbelief'],
    ['Heb 5:13','ἄπειρος λόγου δικαιοσύνης','λόγου','unacquainted with the word of righteousness']]});

C('gen', {g:'Adverbial', n:'Genitive of Association',
 d:'The genitive names the one associated with the head noun, which is normally a σύν- compound.',
 k:'Supply "in association with"; look for a συν- compound noun.',
 x:[['Eph 2:19','ἐστὲ συμπολῖται τῶν ἁγίων','τῶν ἁγίων','you are fellow-citizens with the saints'],
    ['Col 4:10','Ἀρίσταρχος ὁ συναιχμάλωτός μου','μου','Aristarchus my fellow prisoner (= in prison with me)']]});

C('gen', {g:'After certain words', n:'Genitive Direct Object', c:1, a:'Genitive after certain verbs',
 d:'Some verbs take a genitive as their direct object — typically verbs of sensation (touching, hearing, tasting), emotion, sharing, and ruling.',
 k:'Check the lexicon: is this a verb that normally takes a genitive object?',
 x:[['Mark 5:41','κρατήσας τῆς χειρὸς τοῦ παιδίου','τῆς χειρὸς','taking the child by the hand','Sensation.'],
    ['Luke 22:25','οἱ βασιλεῖς τῶν ἐθνῶν κυριεύουσιν αὐτῶν','αὐτῶν','the kings of the Gentiles lord it over them','Ruling.'],
    ['Luke 10:35','ἐπιμελήθητι αὐτοῦ','αὐτοῦ','take care of him','Emotion/volition.']]});

C('gen', {g:'After certain words', n:'Genitive After Certain Adjectives (and Adverbs)',
 d:'Some adjectives and adverbs (ἄξιος, ἔνοχος, ἀξίως, ἔμπροσθεν …) are completed by a genitive.',
 k:'The genitive finishes the meaning of an adjective or adverb.',
 x:[['Matt 26:66','ἔνοχος θανάτου ἐστίν','θανάτου','he deserves death'],
    ['Phil 1:27','ἀξίως τοῦ εὐαγγελίου τοῦ Χριστοῦ πολιτεύεσθε','τοῦ εὐαγγελίου','live in a manner worthy of the gospel of Christ']]});

C('gen', {g:'After certain words', n:'Genitive After Certain Prepositions', c:1,
 d:'The genitive is the object of a preposition. Classify the preposition’s meaning rather than the case.',
 k:'The genitive follows ἀπό, ἐκ, διά, ὑπό, περί, etc.',
 x:[['John 1:3','πάντα διʼ αὐτοῦ ἐγένετο','αὐτοῦ','all things came into being through him'],
    ['Matt 3:13','παραγίνεται ὁ Ἰησοῦς ἀπὸ τῆς Γαλιλαίας','τῆς Γαλιλαίας','Jesus came from Galilee']]});

S('dat', 'Nouns', 'Dative', 'Three families: the pure dative (personal interest: to/for), the locative (in, at, on) and the instrumental (by, with). Supply the right preposition.');

C('dat', {g:'Pure dative', n:'Dative Indirect Object', c:1,
 d:'The person to or for whom the action of a transitive verb is done.',
 k:'Supply "to" or "for" with a transitive verb that already has (or implies) a direct object.',
 x:[['John 4:10','ἔδωκεν ἄν σοι ὕδωρ ζῶν','σοι','he would have given you living water'],
    ['2 Cor 12:7','ἐδόθη μοι σκόλοψ τῇ σαρκί','μοι','a thorn in the flesh was given to me','Passive transform: the indirect object stays dative.']]});

C('dat', {g:'Pure dative', n:'Dative of Interest', a:'advantage (commodi) and disadvantage (incommodi)', c:1,
 d:'The person (rarely thing) whose interest is affected — for their benefit or to their harm.',
 k:'Supply "for the benefit of" or "against / to the detriment of".',
 x:[['1 Cor 6:13','τὰ βρώματα τῇ κοιλίᾳ','τῇ κοιλίᾳ','food is for the stomach','Advantage.'],
    ['Matt 23:31','μαρτυρεῖτε ἑαυτοῖς','ἑαυτοῖς','you testify against yourselves','Disadvantage.'],
    ['2 Cor 5:13','εἴτε γὰρ ἐξέστημεν, θεῷ','θεῷ','if we are out of our minds, it is for God']]});

C('dat', {g:'Pure dative', n:'Dative of Reference/Respect', c:1,
 d:'The dative limits a statement: it is true with reference to the dative noun.',
 k:'Supply "with reference to" (often after an adjective or with intransitive verbs).',
 x:[['Rom 6:11','λογίζεσθε ἑαυτοὺς εἶναι νεκροὺς μὲν τῇ ἁμαρτίᾳ','τῇ ἁμαρτίᾳ','consider yourselves dead with respect to sin'],
    ['Rom 6:2','οἵτινες ἀπεθάνομεν τῇ ἁμαρτίᾳ','τῇ ἁμαρτίᾳ','we who died with reference to sin']]});

C('dat', {g:'Pure dative', n:'Dative of Destination',
 d:'Like an indirect object but with an intransitive verb of motion: the dative is where the motion ends.',
 k:'Supply "to"; the verb is intransitive (ἔρχομαι, ἐγγίζω).',
 x:[['Matt 21:5','ὁ βασιλεύς σου ἔρχεταί σοι','σοι','your king is coming to you'],
    ['Luke 15:25','ὡς ἐρχόμενος ἤγγισεν τῇ οἰκίᾳ','τῇ οἰκίᾳ','as he came and drew near to the house']]});

C('dat', {g:'Pure dative', n:'Dative of Possession',
 d:'The dative owns the subject of an equative verb (εἰμί, γίνομαι, ὑπάρχω).',
 k:'Supply "belonging to"; rephrase with "have".',
 x:[['Luke 1:7','οὐκ ἦν αὐτοῖς τέκνον','αὐτοῖς','they had no child (no child belonged to them)'],
    ['Acts 8:21','οὐκ ἔστιν σοι μερὶς οὐδὲ κλῆρος ἐν τῷ λόγῳ τούτῳ','σοι','you have no part or share in this matter']]});

C('dat', {g:'Pure dative', n:'Dative in Simple Apposition', c:1,
 d:'A dative placed beside another dative to rename it.',
 k:'Two datives side by side with the same referent.',
 x:[['Luke 1:47','ἠγαλλίασεν τὸ πνεῦμά μου ἐπὶ τῷ θεῷ τῷ σωτῆρί μου','τῷ σωτῆρί μου','my spirit rejoices in God my Savior'],
    ['Acts 24:24','σὺν Δρουσίλλῃ τῇ ἰδίᾳ γυναικί','τῇ ἰδίᾳ γυναικί','with Drusilla his wife']]});

C('dat', {g:'Local dative', n:'Dative of Sphere', c:1,
 d:'The dative names the sphere or realm in which the verbal idea takes place (often metaphorical).',
 k:'Supply "in the sphere of" or "in the realm of".',
 x:[['1 Pet 3:18','θανατωθεὶς μὲν σαρκὶ ζῳοποιηθεὶς δὲ πνεύματι','σαρκὶ','put to death in the flesh but made alive in the spirit'],
    ['Matt 5:3','μακάριοι οἱ πτωχοὶ τῷ πνεύματι','τῷ πνεύματι','blessed are the poor in spirit']]});

C('dat', {g:'Local dative', n:'Dative of Time', c:1, a:'time when',
 d:'The dative names the point in time when something happens.',
 k:'Supply "at" or "on"; answer the question "when?"',
 x:[['Matt 17:23','τῇ τρίτῃ ἡμέρᾳ ἐγερθήσεται','τῇ τρίτῃ ἡμέρᾳ','on the third day he will be raised'],
    ['Matt 24:20','μηδὲ σαββάτῳ','σαββάτῳ','nor on a Sabbath','Genitive = kind of time; dative = point of time; accusative = extent of time.']]});

C('dat', {g:'Instrumental dative', n:'Dative of Association', a:'accompaniment, comitative', c:1,
 d:'The dative names the person or thing one associates or keeps company with, often after a σύν- compound verb.',
 k:'Supply "in association with"; look for a συν- compound.',
 x:[['Acts 9:7','οἱ δὲ ἄνδρες οἱ συνοδεύοντες αὐτῷ','αὐτῷ','the men who were traveling with him'],
    ['Rom 8:16','τὸ πνεῦμα συμμαρτυρεῖ τῷ πνεύματι ἡμῶν','τῷ πνεύματι ἡμῶν','the Spirit bears witness with our spirit'],
    ['2 Cor 6:14','μὴ γίνεσθε ἑτεροζυγοῦντες ἀπίστοις','ἀπίστοις','do not be unequally yoked with unbelievers']]});

C('dat', {g:'Instrumental dative', n:'Dative of Manner', a:'adverbial dative',
 d:'The dative describes how the action is done — the attitude or circumstances accompanying it.',
 k:'Supply "with" or "in" and turn into an adverb ("with boldness" = "boldly").',
 x:[['John 7:26','παρρησίᾳ λαλεῖ','παρρησίᾳ','he speaks openly (with boldness)'],
    ['1 Cor 10:30','εἰ ἐγὼ χάριτι μετέχω','χάριτι','if I partake with thankfulness']]});

C('dat', {g:'Instrumental dative', n:'Dative of Means/Instrument', c:1,
 d:'The dative names the impersonal means or tool by which the verb is done.',
 k:'Supply "by means of" or "with"; the dative is impersonal (or used as an instrument).',
 x:[['John 11:2','ἐκμάξασα τοὺς πόδας αὐτοῦ ταῖς θριξὶν αὐτῆς','ταῖς θριξὶν','she wiped his feet with her hair'],
    ['Rom 3:28','λογιζόμεθα γὰρ δικαιοῦσθαι πίστει ἄνθρωπον','πίστει','we hold that a person is justified by faith'],
    ['Eph 2:8','τῇ γὰρ χάριτί ἐστε σεσῳσμένοι','τῇ γὰρ χάριτί','for by grace you have been saved']]});

C('dat', {g:'Instrumental dative', n:'Dative of Agency', ab:1,
 d:'The dative names the personal agent. Very rare: clear cases involve a perfect passive verb and a personal dative.',
 k:'Supply "by"; the dative is a person, and normally the verb is perfect passive.',
 x:[['Luke 23:15','οὐδὲν ἄξιον θανάτου ἐστὶν πεπραγμένον αὐτῷ','αὐτῷ','nothing deserving death has been done by him'],
    ['Jas 3:7','δεδάμασται τῇ φύσει τῇ ἀνθρωπίνῃ','τῇ φύσει τῇ ἀνθρωπίνῃ','has been tamed by humankind']]});

C('dat', {g:'Instrumental dative', n:'Dative of Measure/Degree of Difference',
 d:'With a comparative word, the dative tells by how much one thing exceeds another.',
 k:'Supply "by"; look for a comparative (μᾶλλον, κρείττων) with πολλῷ or τοσούτῳ.',
 x:[['Heb 1:4','τοσούτῳ κρείττων γενόμενος τῶν ἀγγέλων','τοσούτῳ','having become by so much better than the angels'],
    ['Phil 2:12','νῦν πολλῷ μᾶλλον ἐν τῇ ἀπουσίᾳ μου','πολλῷ','now much more in my absence']]});

C('dat', {g:'Instrumental dative', n:'Dative of Cause', c:1,
 d:'The dative names the cause or basis of the action.',
 k:'Supply "because of" or "on the basis of".',
 x:[['Rom 4:20','οὐ διεκρίθη τῇ ἀπιστίᾳ','τῇ ἀπιστίᾳ','he did not waver because of unbelief'],
    ['Gal 6:12','ἵνα τῷ σταυρῷ τοῦ Χριστοῦ μὴ διώκωνται','τῷ σταυρῷ','so that they may not be persecuted because of the cross of Christ']]});

C('dat', {g:'Instrumental dative', n:'Cognate Dative',
 d:'A dative noun related to the verb in form or meaning, usually to intensify it.',
 k:'The noun repeats the idea of the verb (prayer + pray, joy + rejoice).',
 x:[['Luke 22:15','ἐπιθυμίᾳ ἐπεθύμησα','ἐπιθυμίᾳ','I have eagerly desired (with desire I desired)'],
    ['1 Pet 1:8','ἀγαλλιᾶσθε χαρᾷ ἀνεκλαλήτῳ','χαρᾷ','you rejoice with inexpressible joy'],
    ['Jas 5:17','προσευχῇ προσηύξατο','προσευχῇ','he prayed earnestly']]});

C('dat', {g:'After certain words', n:'Dative Direct Object', c:1,
 d:'Some verbs take their object in the dative, especially verbs of personal relation (believe, serve, obey, worship, give thanks, follow).',
 k:'The verb is one that normally takes a dative object (πιστεύω, προσκυνέω, ἀκολουθέω, διακονέω).',
 x:[['Gal 3:6','Ἀβραὰμ ἐπίστευσεν τῷ θεῷ','τῷ θεῷ','Abraham believed God'],
    ['Heb 1:6','προσκυνησάτωσαν αὐτῷ πάντες ἄγγελοι θεοῦ','αὐτῷ','let all God’s angels worship him'],
    ['Mark 2:14','ἀκολούθει μοι','μοι','follow me']]});

C('dat', {g:'After certain words', n:'Dative After Certain Nouns',
 d:'A few nouns of personal relation take a dative.',
 k:'The noun has a verbal idea that would take a dative object.',
 x:[['Matt 8:34','ἐξῆλθεν εἰς ὑπάντησιν τῷ Ἰησοῦ','τῷ Ἰησοῦ','came out to meet Jesus'],
    ['1 Cor 16:15','εἰς διακονίαν τοῖς ἁγίοις','τοῖς ἁγίοις','for service to the saints']]});

C('dat', {g:'After certain words', n:'Dative After Certain Adjectives',
 d:'Some adjectives (ὅμοιος, ἀπειθής, ἐνώπιος …) are completed by a dative.',
 k:'Likeness, obedience, nearness, worthiness adjectives.',
 x:[['Matt 13:31','ὁμοία ἐστὶν ἡ βασιλεία τῶν οὐρανῶν κόκκῳ σινάπεως','κόκκῳ','the kingdom of heaven is like a mustard seed'],
    ['Rom 1:30','γονεῦσιν ἀπειθεῖς','γονεῦσιν','disobedient to parents']]});

C('dat', {g:'After certain words', n:'Dative After Certain Prepositions', c:1,
 d:'The dative is the object of a preposition (ἐν, σύν, and ἐπί/παρά/πρός with the dative).',
 k:'Classify the preposition’s use, not the case.',
 x:[['Mark 1:8','βαπτίσει ὑμᾶς ἐν πνεύματι ἁγίῳ','πνεύματι ἁγίῳ','he will baptize you with the Holy Spirit'],
    ['Luke 2:13','ἐγένετο σὺν τῷ ἀγγέλῳ πλῆθος','τῷ ἀγγέλῳ','there was with the angel a multitude']]});

S('acc', 'Nouns', 'Accusative', 'The case of extent or limitation. Substantival uses limit the verb (direct objects, complements); adverbial uses limit how far, how long, or in what respect.');

C('acc', {g:'Substantival', n:'Accusative Direct Object', c:1,
 d:'The accusative receives the action of a transitive verb.',
 k:'Ask "what (or whom) is the verb done to?"',
 x:[['Mark 2:17','οὐκ ἦλθον καλέσαι δικαίους ἀλλὰ ἁμαρτωλούς','δικαίους','I did not come to call the righteous but sinners'],
    ['Matt 5:46','ἐὰν ἀγαπήσητε τοὺς ἀγαπῶντας ὑμᾶς','τοὺς ἀγαπῶντας','if you love those who love you']]});

C('acc', {g:'Substantival', n:'Double Accusative of Person-Thing', c:1,
 d:'Certain verbs (teach, ask, remind, clothe, anoint) take two objects: a person and a thing.',
 k:'Two accusatives; one is a person, the other an impersonal thing (teach someone something).',
 x:[['John 14:26','ἐκεῖνος ὑμᾶς διδάξει πάντα','ὑμᾶς διδάξει πάντα','he will teach you all things'],
    ['Mark 6:22','αἴτησόν με ὃ ἐὰν θέλῃς','με ὃ ἐὰν θέλῃς','ask me for whatever you wish'],
    ['Heb 1:9','ἔχρισέν σε ὁ θεὸς … ἔλαιον','ἔλαιον','God anointed you with oil']]});

C('acc', {g:'Substantival', n:'Double Accusative of Object-Complement', c:1,
 d:'One accusative is the direct object, the other a complement that predicates something about it — like a predicate nominative inside the object.',
 k:'Supply "to be" or "as" between the two accusatives. The object is normally the more definite one.',
 x:[['John 15:15','ὑμᾶς δὲ εἴρηκα φίλους','φίλους','I have called you friends'],
    ['Matt 22:43','Δαυὶδ ἐν πνεύματι καλεῖ αὐτὸν κύριον','κύριον','David in the Spirit calls him Lord'],
    ['Rom 3:25','ὃν προέθετο ὁ θεὸς ἱλαστήριον','ἱλαστήριον','whom God put forward as a mercy seat']]});

C('acc', {g:'Substantival', n:'Predicate Accusative',
 d:'An accusative (noun or adjective) that predicates something about another accusative through an accusative participle or infinitive of an equative verb.',
 k:'Like a predicate nominative, but everything is accusative because it hangs on an infinitive or participle.',
 x:[['Luke 4:41','ᾔδεισαν τὸν Χριστὸν αὐτὸν εἶναι','τὸν Χριστὸν','they knew he was the Christ'],
    ['Eph 2:1','ὑμᾶς ὄντας νεκρούς','νεκρούς','you who were dead']]});

C('acc', {g:'Substantival', n:'Accusative Subject of the Infinitive', c:1,
 d:'The accusative functions as the subject of an infinitive.',
 k:'Translate the infinitive as a finite verb and the accusative as its subject.',
 x:[['Mark 9:5','καλόν ἐστιν ἡμᾶς ὧδε εἶναι','ἡμᾶς','it is good for us to be here'],
    ['Acts 28:6','ἔλεγον αὐτὸν εἶναι θεόν','αὐτὸν','they said that he was a god','With two accusatives, the more definite one is the subject.']]});

C('acc', {g:'Substantival', n:'Accusative of Retained Object',
 d:'When a verb with a person-thing double accusative goes passive, the person becomes the subject and the thing stays in the accusative.',
 k:'Passive verb + an accusative "thing" object.',
 x:[['2 Thess 2:15','κρατεῖτε τὰς παραδόσεις ἃς ἐδιδάχθητε','ἃς','hold to the traditions which you were taught'],
    ['1 Cor 12:13','πάντες ἓν πνεῦμα ἐποτίσθημεν','ἓν πνεῦμα','we were all made to drink one Spirit']]});

C('acc', {g:'Substantival', n:'Accusative in Simple Apposition', c:1,
 d:'An accusative standing beside another accusative to rename it.',
 k:'Two accusatives side by side with the same referent; no verb of calling/making between them.',
 x:[['Acts 16:31','πίστευσον ἐπὶ τὸν κύριον Ἰησοῦν','Ἰησοῦν','believe in the Lord Jesus'],
    ['Eph 1:7','τὴν ἀπολύτρωσιν … τὴν ἄφεσιν τῶν παραπτωμάτων','τὴν ἄφεσιν','redemption … the forgiveness of trespasses']]});

C('acc', {g:'Adverbial', n:'Adverbial Accusative', a:'accusative of manner',
 d:'The accusative functions like an adverb, qualifying the verb. Many such accusatives became fixed adverbs (δωρεάν, πρῶτον).',
 k:'Translate as an adverb; it answers "how?"',
 x:[['Matt 10:8','δωρεὰν ἐλάβετε, δωρεὰν δότε','δωρεὰν','you received freely; give freely'],
    ['Matt 6:33','ζητεῖτε δὲ πρῶτον τὴν βασιλείαν','πρῶτον','but seek first the kingdom']]});

C('acc', {g:'Adverbial', n:'Accusative of Measure', a:'extent of space or time', c:1,
 d:'The accusative gives the extent of the action: how far or how long.',
 k:'Supply "for the extent of" or "for the duration of".',
 x:[['Matt 4:2','νηστεύσας ἡμέρας τεσσεράκοντα καὶ νύκτας τεσσεράκοντα','ἡμέρας τεσσεράκοντα','having fasted forty days and forty nights','Time.'],
    ['John 6:19','ἐληλακότες οὖν ὡς σταδίους εἴκοσι πέντε','σταδίους','when they had rowed about twenty-five stadia','Space.'],
    ['Luke 2:44','ἦλθον ἡμέρας ὁδόν','ἡμέρας ὁδόν','they went a day’s journey']]});

C('acc', {g:'Adverbial', n:'Accusative of Respect', a:'(general) reference',
 d:'The accusative limits a statement: it is true with respect to the accusative.',
 k:'Supply "with respect to" or "concerning".',
 x:[['Rom 10:5','Μωϋσῆς γὰρ γράφει τὴν δικαιοσύνην τὴν ἐκ νόμου','τὴν δικαιοσύνην','Moses writes concerning the righteousness that is by the law'],
    ['Rom 12:18','τὸ ἐξ ὑμῶν, μετὰ πάντων ἀνθρώπων εἰρηνεύοντες','τὸ ἐξ ὑμῶν','as far as it depends on you, live at peace with all people']]});

C('acc', {g:'Special uses', n:'Accusative After Certain Prepositions', c:1,
 d:'The accusative is the object of a preposition (εἰς, πρός, διά + acc., κατά + acc., μετά + acc. …).',
 k:'Classify the preposition’s use, not the case.',
 x:[['John 1:1','ὁ λόγος ἦν πρὸς τὸν θεόν','τὸν θεόν','the Word was with God'],
    ['Mark 1:9','ἐβαπτίσθη εἰς τὸν Ἰορδάνην','τὸν Ἰορδάνην','he was baptized in the Jordan']]});
