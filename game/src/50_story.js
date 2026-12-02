// ================= STORY =================
// Frame: the player believes they are Aldren, the Dawnblade, returning from death.
// Truth (revealed in the castle, not here): they are Prince Varek.
const N=(t)=>({who:'',text:t});
const LORE={
 chapel_hymn:['A hymnal left open on the balcony rail, its pages soft with handling.','"Every soul a spark. Every spark a coal of the First Fire. And when the body fails, the spark flies home, and the Hearth is warmer for it."','In the margin, in a careful hand: "Then where are they all going now?"'],
 chapel_hearth:['The altar of the First Fire. The great brazier on it has been cold for years.','Carved around its base: THE HEARTH REMEMBERS EVERY SPARK THAT COMES HOME.','Scratched beneath it, small and recent: NOT ANY MORE.'],
 under_note:['A monk\'s last notes, written by candlelight:','"The sparks are not going home. They gather down here instead, among the bones they came from, and they will not be still."','"Brother Halvard says it is the Prince\'s fire holding them. I think they are lost. I think the way home has been closed."'],
 under_urns:['Shelves of ash urns, row on row, each with a name painted on the lid.','Some of the urns are cracked from the inside, as though something burned its way out.','The ash in those is cold and grey. The ash in the others is still warm.'],
 camp_orders:['Orders nailed to a tent pole, weathered almost blank:','"Vanguard: hold the hill and watch the bridge. If the Loyalists cross, send word to the mill road. Do not engage their captain. I will deal with him myself. A."','No one ever came to deal with him.'],
 camp_tent:['A command tent, its canvas scorched. Inside: a camp cot, a folding desk, a cold lamp.','On the desk lies an unsent letter: "Mother. The war is nearly done. When it is, I will come home and help Father with the barrels, and you can stop lighting candles for me. Your loving son."','Rain has smudged the signature. Only the first letter is clear: A.'],
 bridge_plaque:['A bronze plaque set into the bridge\'s first pier:','"EDMAR\'S BRIDGE. RAISED SO THAT NO ONE IN THE MARCH NEED WAIT ON THE FERRY TO SEE THEIR KIN IN CORRAN."','Below it, newer, burned into the stone: ROAD CLOSED BY ORDER OF THE CROWN. NO ONE LEAVES THE MARCH.'],
 bridge_ledger:['The toll-keeper\'s ledger, kept in a soldier\'s blunt hand:','"Turned back: a cart of grain. A family of six. A priest. A boy with a dog. A woman who said her husband was dying in Corran."','The last line: "Captain says the Prince will come back across this bridge one day, and it must be held until he does. So we hold."'],
 warden_mask:['A pale mask lies in the road, carved from birch and painted white. It has no mouth. The eyeholes are scorched from the inside.','Burned into the back are the horned crown and a warden\'s oath: I GIVE MY FACE TO THE CROWN. LET NO ONE KNOW ME BUT HIM.','The straps have rotted through. It is the only one you have seen come off.'],
 loyalist_oath:['A soldier\'s oath-book, its pages fused together by heat. Only the first can still be read:','"I take the Prince\'s fire into my hand, and I will not let it go. While it burns, I serve. When it is out, I serve."','The page carries a scorch mark in the shape of a palm.'],
 tomb:['A stone sarcophagus, its lid cracked in two from the inside.','The name carved into it has been chiselled away. Not by weather. By many hands, many times.','On the underside of the broken lid, scratched from within: tally marks. Hundreds of them.','Whoever buried you did not want you found.'],
 crypt_offering:['At the foot of the sarcophagus lie offerings: dried thistle, a cup of wine gone to vinegar, a bowl of cold ash.','Someone tended this grave, and often. The candle wax is layered thick, season upon season.','Pressed into the newest candle is a thumbprint, and one word scratched with a fingernail: SOON.'],
 crypt_epitaph:['An epitaph was carved into the wall above the tomb, then attacked with a hammer.','Only fragments survive: "...HERE SLEEPS ONE WHO WAS..." "...AND THE FIRE SHALL KEEP HIM UNTIL..." "...LET NO HAND..."','The rest is rubble.'],
 names:['Scratched into the wall, in a dozen different hands:','"The Prince\'s riders sealed the ossuary with us inside. We were 31. Then 26. Then 19."','"If the Dawnblade finds this, tell him our names. Edda. Rowan. Little Pim. Hask the cooper. Tell him to make it hurt."'],
 cata_hearth:['An old carving of the Hearth faith: a great fire, and beneath it a crowd of small figures, each with a spark rising from its chest.','The words read: EVERY SOUL A SPARK. EVERY SPARK RETURNS TO THE HEARTH.','The monks taught that when you die, your spark flies home to the First Fire. The dead in these halls did not stay down. Something kept their sparks from going home.'],
 cata_ledger:['A monk\'s ledger of the interred, bound in cracked leather.','The early pages are careful: names, trades, a line of prayer for each. Then the war begins, and the entries shrink to names. Then to numbers. Then to nothing.','The last page, in a shaking hand: "Brother Halvard says to leave the dead unburned, in case the Dawnblade can bring them back. I fear the Prince already has."'],
 vil_board:['Wenhollow\'s notice board, buried under notes.','MISSING: Oren Ashby, farmer, tall, laughs too loud. MISSING: both Tallow girls. MISSING: Father Cobb. MISSING: the whole of Thornfield.','Over all of them, a fresh note in a child\'s hand: THE DAWNBLADE CAME BACK. I SAW HIM. — T.'],
 vil_chair:['A chair pulled close to the fire, with a bowl of stew set before it.','The stew is warm. A spoon rests beside it, polished bright.','No one has sat here in a long, long time.'],
 vil_memorial:['A standing stone, newly raised. The names of Wenhollow\'s dead are cut into every face of it, and there is no room left.','At the bottom the names run off the stone and onto the ground, smaller and smaller.','One line at the top is older than the rest, worn almost smooth: "IN THANKS TO KING EDMAR, WHO GAVE US THE BELL AND THE BRIDGE."'],
 proclaim:['A charred proclamation, nailed to a post:','"BY DECREE OF HIS HIGHNESS PRINCE VAREK: The harvest of the March is forfeit to the war. Any who hide grain shall burn beside it."','Beneath it someone has carved a rising sun, the sign of the Dawnblade, and the words: HE WILL COME BACK.'],
 fields_scarecrow:['A scarecrow stands in the burned wheat, dressed in a scorched Dawnguard tabard. A tin sun is nailed where its heart would be.','Prayers are pinned all over it, fluttering: "Come home." "Bring my sons back." "Burn him like he burned us." "Please."','The villagers walk out here at dusk to talk to it. It is the closest thing to a hero they have had in three years.'],
 fields_cart:['A refugee cart lies on its side, its ox long gone.','Among the scattered belongings is a letter, never sent: "Hennet, we are leaving for Corran. They say the Dawnguard holds the walls and no fire can pass them. Meet us there. Bring the goat."','Corran fell that same season.'],
 shepherd:['A child\'s drawing on a scorched board: a tall man with a crook, a field of sheep, a smiling sun.','Beneath it, in a grown-up hand: "Brann, come home before dark."'],
 fields_pen:['The posts of a sheep pen, burned black. On every post a name is painted, careful and crooked: Dumpling. Old Mag. Thistle. Big Rowan. Little Rowan.','Forty-two names in all.','The paint is fresh. Someone has been repainting them every few days, so that they will not fade.'],
 brann_bell:['A small brass bell on a scorched ribbon, the kind tied around a lead ewe\'s neck.','It has been polished so often that its pattern has worn away. When you lift it, it does not ring. Its clapper is gone.'],
 bellnote:['A bellringer\'s log, swollen with damp:','"Rang the great bell for the crowning of Prince Varek. Seventeen strokes, one for each year of his father\'s peace. The people cheered. The Prince did not smile once."','"Ser Ossian guards the belfry now. He swears the bell will never ring again."'],
 tower_portrait:['A royal portrait, fallen from the wall and slashed through with a blade.','It shows a grey-bearded king with kind eyes, one hand resting on the shoulder of a young prince in black.','The prince\'s face has been cut out of the canvas entirely. Whoever did it was very thorough.'],
 belfry_bell:['The great bell hangs silent, cracked from lip to crown.','Around its rim runs an inscription: CAST FOR THE CROWNING OF VAREK, SON OF EDMAR. MAY HIS REIGN BE LONG AS THIS BELL\'S VOICE.','Beneath it, someone has added with a chisel: AND NOT ONE STROKE LONGER.','Its clapper is gone. It was cut free carefully, by someone who did not want it to break.'],
 wish:['Coins glint in the silt. Wishes, thrown down by children.','One is wrapped in a scrap of paper: "Please let the Dawnblade come back. Please let Papa come home."'],
 well_toy:['A child\'s toy knight carved from pine, lying in the silt.','His sword is snapped and his paint nearly gone, but you can still make out the little sun on his shield.','Someone tried to mend the sword with twine. They tied the knot three times.'],
 kennellog:['The kennelmaster\'s ledger:','"The Prince\'s hounds are bred to know one scent only: their master\'s. Gnasher, the largest, takes meat from no other hand."','"His Highness feeds them himself: live coals, from an iron glove. He says a hound should carry its master\'s fire."','Last entry: "Since Corran, Gnasher will not stop howling. I have chained the pit and fled."'],
 kennel_collar:['A leather collar wide enough to circle a man\'s waist, studded with iron.','A brass plate is riveted to it. Engraved in a careful hand: GNASHER. GOOD BOY.','Beneath, a single initial: V.'],
 pit_bones:['Bones, and the shields of the men they belonged to. Dawnguard, by the rising sun on every one.','They came down here to kill the Prince\'s hound. Its chain is long, and its patience longer.'],
 road_vanguard:['Dawnguard soldiers lie where the witch\'s dead caught them, still in formation.','In a satchel, a sealed order: "Vanguard to clear the mill road. Hold until I come. Do not face the witch alone. A."','They held. They are still holding.'],
 road_sign:['A signpost, half burned: WENHOLLOW ← · SALLOW MILL → · CORRAN ↑','Nailed beneath the Corran arrow: ROAD CLOSED BY ORDER OF THE CROWN.','Beneath that, in charcoal: ROAD CLOSED BY ORDER OF THE DEAD.'],
 miller:['A note pinned to a flour sack with a kitchen knife:','"The witch came bearing the Prince\'s seal. She said the mill was hers now, and the valley with it. She said she was paid in something older than gold."','"Hide the children in the loft. Do not let her sing to them."'],
 mill_loft:['Drawings scratched into the floorboards of the loft where the miller hid his children.','A tall lady with long white hair, musical notes pouring from her mouth. The children have drawn themselves smiling, holding her hands.','In every drawing, the lady has no feet. Only a scribble of smoke.','The last drawing is of the loft itself. It is empty.'],
 mill_contract:['A fragment of a contract in a beautiful, old-fashioned hand. Most of it has burned.','"...that the flame of the undersigned be divided among his faithful and kept by them, so that while one ember burns, he shall not truly die..."','"...and the price of the keeping is the March. Witnessed by Sallow, of the Coven of the Mill." The signature at the bottom has been burned away.'],
 sallow_lullaby:['Words scratched around the base of the great millstone, over and over:','"Hush now, little ember, the night is cold and deep. The crown is in the river and the king has gone to sleep."','"Hush now, little ember, and keep your fire small. When the Dawn comes looking, you were never here at all."'],
 chapter2:['The road east is drowned. Black water stretches to the horizon, broken only by the spires of a sunken town.','Beyond it, on a cliff above the sea, the Prince\'s castle waits. Whatever was taken from you, the rest of it lies that way.','— CHAPTER II: THE DROWNED COAST — is not yet written. You may keep exploring the March.'],
 road_boat:['A small boat tied to a drowned fence post. Inside lies a Dawnguard cloak, folded with care, and a whetstone still warm from someone\'s hand.','Bootprints lead from the boat into the black water, heading east.','Someone came through here not long ago. Someone in a hurry.']
};
const LORE_META={chapel_hymn:['The Open Hymnal','book'],chapel_hearth:['Altar of the First Fire','tablet'],under_note:["A Monk's Last Notes",'book'],under_urns:['Ash Urns','urns'],camp_orders:['Vanguard Orders','sign'],camp_tent:['The Command Tent','tent'],bridge_plaque:["Edmar's Plaque",'tablet'],bridge_ledger:["Toll-Keeper's Ledger",'book'],warden_mask:["Warden's Mask",'mask'],loyalist_oath:["Loyalist's Oath-Book",'book'],tomb:['Cracked Sarcophagus','tomb'],crypt_offering:['Grave Offerings','offering'],crypt_epitaph:['Defaced Epitaph','tablet'],names:['Names on the Wall','tablet'],cata_hearth:['Carving of the Hearth','tablet'],cata_ledger:['Ossuary Ledger','book'],
 vil_board:['Notice Board','board'],vil_chair:['The Empty Chair','chair'],vil_memorial:['Wenhollow Memorial','memorial'],proclaim:['Royal Proclamation','sign'],fields_scarecrow:['The Dawn Scarecrow','scarecrow'],fields_cart:['Overturned Cart','cart'],
 shepherd:["A Child's Drawing",'sign'],fields_pen:['Burned Sheep Pen','posts'],brann_bell:["Shepherd's Bell",'smallbell'],bellnote:["Bellringer's Log",'book'],tower_portrait:['Slashed Portrait','portrait'],belfry_bell:['The Coronation Bell','tablet'],
 wish:['Wishing Coins','note'],well_toy:['Wooden Knight','toy'],kennellog:["Kennelmaster's Ledger",'book'],kennel_collar:['Great Collar','collar'],pit_bones:['Gnawed Shields','bones'],road_vanguard:['Fallen Vanguard','bones'],road_sign:['Crossroads Sign','sign'],
 miller:["Miller's Note",'note'],mill_loft:["Children's Drawings",'note'],mill_contract:['Charred Contract','note'],sallow_lullaby:['Scratched Lullaby','tablet'],chapter2:['The Drowned Road','sign'],road_boat:['Moored Boat','boat']};
const EXTRA_LORE={crypt:[['crypt_offering',8],['crypt_epitaph',27]],catacombs:[['cata_hearth',5],['cata_ledger',43]],village:[['vil_board',14],['vil_chair',25],['vil_memorial',58]],
 tower:[['tower_portrait',16]],belfry:[['belfry_bell',6]],well:[['well_toy',12]],kennels:[['kennel_collar',46]],pit:[['pit_bones',8]],fields1:[['fields_scarecrow',33],['fields_cart',52]],
 fields2:[['fields_pen',8],['loyalist_oath',22]],brann:[['brann_bell',6]],millroad:[['road_vanguard',7],['warden_mask',27],['road_sign',46]],mill:[['mill_loft',6],['mill_contract',28]],sallow:[['sallow_lullaby',6]],roadsend:[['road_boat',10]]};
// Ember Sigils: each grants one talent point. [id, column, stand row] in that room.
const EXTRA_ITEMS={well:[['sigil_well',14,2]],tower:[['sigil_tower',4,12]],fields2:[['sigil_rise',14,25]],millroad:[['sigil_road',37,8]],
 chapel:[['sigil_chapel',30,8]],undercroft:[['sigil_under',27,7]],bridge:[['sigil_bridge',10,19]]};
const NPCNAME={agna:'Sister Agna',captain:'Captain Garran',halvard:'Brother Halvard',maren:'Maren',tobin:'Tobin',dace:'Sergeant Dace',pell:'Pell the Peddler',wynn:'Corporal Wynn',brann:'Brann',ossian:'Ser Ossian',gnasher:''};
// Each stage: [first conversation, repeat 1, repeat 2, ...]. Repeats cycle.
const NPCTALK={
 agna:[[["Footsteps. Heavy ones. A knight?","I am Sister Agna. I keep the last Hearth in Wenhollow. The fire up there is Halvard's; this one is older.","Come closer. My eyes are gone, but I can feel a spark from across a room. Yours is... very loud."],
   ["The undercroft below is full of sparks that cannot go home. They drift. Do not let them near you; they are confused, and they burn."],
   ["The Hearth teaches that every spark returns to the First Fire. I have kept this flame for sixty years, waiting to see one do it."],["Rest by my fire if you like. It does not ask who you are."]],
  [["The Shepherd's spark came home. I felt it go. Only it did not go home to the Hearth. It went to you.","...I do not know what that means. I am an old woman."],["Halvard says you are the Dawnblade. Halvard believes what he needs to."]],
  [["Two sparks now, and the witch's among them. Your fire is growing.","When the Prince was a boy, King Edmar brought him down here to light a candle for his mother. He held it so carefully. He was afraid of burning the wax.","Strange, the things one remembers."],["Go carefully east. The road there is drowned, and the drowned do not rest."]]],
 captain:[[["You leave me my oath. Then I will keep the bridge a while longer.","No one has crossed it in three years. Not one. I did my duty."],["My hand? It has not opened since Corran. I am not sure it still can."],["When he comes back across this bridge, I will be here. Someone must be."]]],
 halvard:[
  [["A knight, walking out of the ossuary on his own two feet. Gods. I have waited three years to see something like that.","I am Brother Halvard. I keep the Ember Shrine. Rest at one and its flame will mend you. Bring it Ash Shards and it will make you stronger.","The flame leans toward you, friend. It has never done that for anyone.","They say that when the Dawnblade fell at Corran, his light was scattered, and the Prince's creatures took the pieces. I wonder."],
   ["The Hearth teaches that every soul carries a spark of the First Fire. When we die, the spark flies home.","Or it did. The Prince's fire holds the sparks of the dead fast. That is why they walk. They are trying to get home, and they cannot."],
   ["I knew King Edmar, you know. A gentle man. He said a crown is a hearth, and a king only the one who keeps it lit.","His son kept it lit the way a fire keeps a house."],
   ["Rest whenever you need to. The dead will rise again. But so will you."]],
  [["The flame you took from the Shepherd. I can feel it from here.","I always imagined the Dawnblade's light would feel like morning. This feels warmer. Like a hearth. Or a house on fire.","Forgive me. An old monk's foolishness."],
   ["Brann was one of my flock once. He brought his lambs to be blessed every spring, and wept every time one of them was sold."],
   ["Rest, friend. The road ahead is longer than the road behind."]],
  [["The witch is gone. The valley breathes again.","I have prayed at this shrine every night for three years. Tonight, for the first time, I think it answered. It spoke a name.","...I did not catch it. Never mind. Rest, friend."],
   ["When you reach the coast, look for the lighthouse. The Dawnguard keep a shrine there. Tell Saint Elda that Halvard of Wenhollow is still alive. She will not believe it."],
   ["Whatever you find in the east, come back and tell me. I would like to know how the story ends."]]],
 maren:[
  [["They came at night. The Prince's riders, with torches.","My husband Oren went out to speak with them. Only to speak.","...I keep his supper warm by the fire. Every night. Isn't that foolish?","Tobin thinks you're him. The hero. I've told him not to hope. But if you are... bring them home. Please."],
   ["Oren made that chair himself. He said a man should have a seat by his own fire, even if he never has time to sit in it."],
   ["Before the war, the Prince rode through Wenhollow once. Tobin wasn't born yet.","He bought every apple at the market and paid double, and he hardly said a word. I remember thinking he looked so tired, for someone so young."],
   ["Whoever you are, eat something before you go. You look like you crawled out of a grave."]],
  [["Brann is dead? Gods. He used to bring us a lamb every midwinter.","He wasn't wicked. The Prince put fire in him and called it a gift.","Thank you. I think. I don't know what to feel any more."],
   ["I told Tobin the Shepherd is resting now. He asked if the sheep are with him. I said yes."],
   ["You never eat when I offer. You never sit. Do you sleep, at least?"]],
  [["People are coming back to the fields. Not many. Some.","When you find the Prince, make him feel every life he took. Every one.","...Forgive me. You don't need an old widow's hate. Or maybe you do. Maybe that's what you're for."],
   ["I put Oren's name on the stone today. I'd been waiting. I don't know what for."],
   ["Come back alive. Tobin couldn't bear it. I'm not sure I could either."]]],
 tobin:[
  [["It's YOU, isn't it? The Dawnblade! Mama says I'm being silly, but I KNOW.","Your hair's all white, but that's just ash from the fire. Heroes get dirty too.","When you find the Prince, chop his head right off. Then Papa can come home."],
   ["I drew you! Well, I drew the Prince too. Horns and everything. Mama burned that one. She said not to draw monsters."],
   ["Sergeant Dace says heroes never get scared. Gran says hair goes white from a really big fright. Were you scared?"],
   ["I put a note on the board so everyone knows you're back. I signed it and everything."]],
  [["You beat the Shepherd! I told everyone! Nobody believed me but now they do!","When I grow up I'm going to be a knight just like you."],
   ["Do you have a horse? Heroes have horses. Maybe yours ran away in the fire."],
   ["Mama says the Shepherd's sheep went to the Hearth with him. I hope they have grass there."]],
  [["I made a sword out of a fence post! Watch! Hyah!","...Hey. What's your real name? Heroes always say their name before a fight. You never say yours."],
   ["When Papa comes home I'm going to show him my sword. And you. I'm going to show him you."],
   ["Are you going away? Heroes always go away. That's the worst part of stories."]]],
 dace:[
  [["Sergeant Dace. Dawnguard, retired, on account of the arm.","I was at Corran. Saw the Dawnblade and the Prince go at it on the castle wall. Steel and fire, the two of them, and then both went over into the smoke.","We searched for three days. Never found either one. Folk have been waiting for a hero to walk back out of the dark ever since.","You fight like a Dawnguard man. Or near enough. Where'd you train?"],
   ["A soldier's advice: the Prince's Loyalists carry shields like walls. Raise your own and catch their blow at the last moment. A good parry'll knock them off balance.","And don't fight tired. Mind your stamina, and roll when the big ones wind up."],
   ["Corran was the worst of it. The Prince came over the walls himself. Fire on his blade, fire in his eyes. Never shouted. Never said a word. Just came."],
   ["Aldren was the only one who could stand in front of him. A cooper's son from outside Corran. Didn't look like much.","Then he drew that blade and it was like the sun came up."],
   ["There's a rumour Varek can't be killed. That he hid pieces of himself in his creatures, like eggs in a nest.","Soldier's talk. Probably."]],
  [["The Shepherd's dead? Alone, you did that?","...Maybe the stories are true. Maybe he has come back."],
   ["You walk like a man carrying something heavy. I knew a few like that in the Dawnguard. Most of them didn't come home."],
   ["You didn't take a scratch out there that you couldn't walk off. I've seen one other man fight like that.","...Ah, never mind me."]],
  [["Word from the coast. Somebody in golden armour seen on the Drowned Road, heading for the Prince's castle.","Some say it's the Dawnblade's ghost. Some say an impostor, wearing his colours to rally fools.","Either way, you'll be wanting a word with him, I expect."],
   ["If it is an impostor, he's a brave one. Nobody wears the sun on the Drowned Road unless they mean it."],
   ["I'd come with you, if I had two arms and ten fewer years. Give the Prince my regards. Use the sharp end."]]],
 pell:[
  [["Pell's the name, peddling's the game! Fine goods for desperate times!","Ash Shards? Everyone wants Ash Shards these days. Don't ask me why. Let's trade!"],["Back again! Let's see what Pell's got."],
   ["Heard a funny thing from a Loyalist deserter. Said the Prince's own guard won't speak his name. They call him 'the One Who Sleeps'. Spooky, eh? Now, buy something."]],
  [["Heard you flattened the Shepherd! Good for business, that. Let's trade!"],["Back again! Let's see what Pell's got."],
   ["The witch at the mill used to buy thread from me. Silver thread, by the yard. Never asked what for. Never wanted to know."]],
  [["Heading east, are we? Nobody comes back from the Drowned Road. But you look like you might.","Stock up first!"],["Back again! Let's see what Pell's got."],
   ["If you meet the golden fellow on the coast, tell him Pell gives a discount to heroes. Ten percent. Five, if he's an impostor."]]],
 wynn:[[["...That armour. Is it... Gods. It's you. You came back.","The witch, Sallow. She was the Prince's creature. When she sings, the dead get up.","The others ran ahead to clear the road for you. Like you ordered. I'm the last.","Don't look at me like that, Commander. Just... finish it."]]],
 brann:[[["The sheep... I can almost hear them again. You left me the warmth. Why?","I'll sit here a while. Somebody ought to remember the flock."],["I painted their names on the posts so I wouldn't forget. Funny. Now I remember everything. Even the things I'd rather not."],
   ["That night, there was a man in black on a black horse. He said I could keep my flock safe if I kept something for him. I said yes. Gods help me, I said yes."],["Go on. I'll keep the fire low."]]],
 ossian:[[["You spared me. He never spared anyone.","...Who are you, beneath all that ash? No. Don't answer. I am not sure I wish to know."],
   ["I served King Edmar for thirty years. When he died, the bell rang for his son. I watched a quiet boy become a fire."],
   ["The old king used to climb up here to listen to the wind in the bell. He said it sounded like the March breathing."],["The bell is silent. Let it stay so."]]],
 gnasher:[[["The great hound thumps its tail once and rests its head on its paws. It watches you leave, as if you might not come back."],["The hound sniffs your gauntlet, sneezes, and settles down again, satisfied."]]]
};
// ---------- Journal ----------
const PEOPLE={
 agna:{name:'Sister Agna',bio:['The blind keeper of the old Hearth chapel beneath Wenhollow. She has tended its flame for sixty years, and says she can feel a soul\'s spark from across a room.']},
 captain:{name:'Captain Garran, the Bridge-Ward',bio:['A Loyalist captain who closed Edmar\'s Bridge by order of the crown, so that no one could leave the March for Corran.','Spared, he keeps the bridge still, with his fist closed around a coal that went out long ago.']},
 aldren:{name:'Aldren, the Dawnblade',bio:['Hero of the Dawnguard. A cooper\'s son from outside Corran who rose to command the order of the rising sun.','At the siege of Corran he met Prince Varek on the castle wall. Both fell into the smoke. Neither was ever found.','The people of the March believe he will return.'],
  bio2:['A stranger in golden armour has been seen on the Drowned Road, wearing the Dawnguard\'s sun, riding east toward the Prince\'s castle.']},
 varek:{name:'Prince Varek',bio:['Son of King Edmar. Crowned at nineteen to the seventeen strokes of the coronation bell. Within a year, the March was burning.','He led his armies himself. No one living has seen his face.','He fell at Corran with the Dawnblade. His creatures still hold the March, each guarding a flame he gave them.']},
 halvard:{name:'Brother Halvard',bio:['A monk of the Hearth who keeps the Ember Shrine at Wenhollow. He has tended the dead and the living alike for three years of war.','He knew the old king, and does not speak of the new one.']},
 maren:{name:'Maren',bio:['A widow of Wenhollow. Her husband Oren went out to speak with the Prince\'s riders and never came back.','She keeps his supper warm every night, and his son believes in heroes.']},
 tobin:{name:'Tobin',bio:['Maren\'s son. Certain, from the first moment, that you are the Dawnblade. He has told the whole village.']},
 dace:{name:'Sergeant Dace',bio:['A one-armed veteran of the Dawnguard who saw the fall of Corran. He watches the way you fight.']},
 pell:{name:'Pell the Peddler',bio:['A travelling merchant who has somehow survived three years of war by selling to everyone and asking nothing.']},
 wynn:{name:'Corporal Wynn',bio:['The last of the Dawnguard vanguard sent to clear the mill road. He called you Commander.']},
 brann:{name:'Brann, the Burned Shepherd',bio:['A gentle shepherd of the Blackwheat Fields who made a bargain to save his flock. The flock burned anyway.']},
 ossian:{name:'Ser Ossian',bio:['Knight of the old king\'s household, sworn to keep the coronation bell silent forever.']}
};
const FOES={
 dawnguard:{name:'Fallen Dawnguard',desc:'Soldiers of the order of the rising sun, fallen on the hill above the bridge and raised again by the Prince\'s fire. They still march in step. They still hold the line.'+'\n\n'+'The gilt on their shields has blistered in the heat that keeps them standing. The fire inside them does not care whose side they died on. Break their guard with a heavy blow, or get behind it.'},
 warden:{name:'Toll-Warden',desc:'Loyalist crossbowmen who man Edmar\'s Bridge behind tall pavises painted with the horned crown. They turned back every cart and every family that tried to leave the March.'+'\n\n'+'Their oath was the same as every Loyalist\'s: a coal held in the hand until it died. They wind their crossbows slowly. Dodge the bolt, then close in before the next.'},
 wisp:{name:'Ember Wisp',desc:'A stray spark of the dead, drifting through the undercroft where its body lies. The Prince\'s fire will not let it fly home, and it cannot rest.'+'\n\n'+'When something living comes near, it flares and bursts, as if trying to get warm. Put it out before it does, and it rises, just for a moment, like it remembers which way home is.'},
 captain:{name:'Captain Garran, the Bridge-Ward',desc:'The Loyalist captain who closed Edmar\'s Bridge by order of the crown, so that no one could leave the March for Corran. He has held it ever since.'+'\n\n'+'He swore his oath on a coal from the Prince\'s fire, like all his men, and has never once opened his hand. The coal has long since burned through the gauntlet, and into the palm beneath.',take:'He set down the halberd as if it weighed nothing at all.',spare:'He keeps the bridge still. He lets you pass without a word.'},
 husk:{name:'Ashen Husk',desc:'The dead of the March, raised by the Prince\'s fire. The spark that once lived in them is held fast; what remains remembers only hunger, and the shape of old chores.\n\nThe spark they cannot set free smoulders on inside them, and shows through the cracks in their ash-grey skin. When a husk raises its arms to strike, the fire rises with it.'},
 hound:{name:'Cinder Hound',desc:'Bred in the royal kennels to hunt by scent. They were taught one smell to love, and every other to hate.\n\nThe Prince fed them embers from his own gauntleted hand, so that his fire would run in their blood. It still does. Their manes have smouldered since they were pups.'},
 archer:{name:'Hollow Archer',desc:'Once the poachers and wardens of the March. Now they guard its roads for a master they never met.\n\nWhen the wardens took the Prince\'s coin, they took his masks too, so that the March would not know its own people. The masks never came off. Behind them now there is only dark, and a single coal where an eye should be.'},
 crow:{name:'Carrion Crow',desc:'Fat on the war. The villagers say Mother Sallow sees through their eyes.'},
 knight:{name:'Loyalist',desc:'Soldiers who swore to the Prince and never unswore. Their shields bear the horned crown. They do not flee, and they do not surrender. Catch their thrust on your shield to break their guard.\n\nEach swore his oath holding a live coal from the Prince\'s fire in his bare hand, and did not let go until it died. Most of them fell at Corran. The oath did not. It burns behind their visors still.'},
 brann:{name:'Brann, the Burned Shepherd',desc:'He made a bargain on the night his flock burned: keep a flame safe, and his sheep would be spared. He kept his half.\n\nHe wears the skull of Big Rowan, the lead ram of his flock, so that the sheep will know him when he finds them in the dark.',take:'You took the flame back. He thanked you for it.',spare:'You left him the warmth. He sits with his flock\'s names now, and remembers.'},
 sallow:{name:'Mother Sallow',desc:'Eldest of the Coven of the Mill. She sings, and the dead get up. She witnessed the bargain that keeps the Prince\'s fire burning.\n\nNo one in Wenhollow remembers her young, and their grandmothers did not either. The miller\'s children used to say there were no feet beneath her skirts. Only smoke.',take:'Her fire is yours. Her laughter lingered after she was gone.',spare:'She walked away laughing. A bargain is a bargain, she said.'},
 ossian:{name:'Ser Ossian, the Bell-Knight',desc:'Sworn knight of King Edmar. He guards the bell that rang for the crowning of Prince Varek, and has sworn it will never ring again.\n\nHe had the bell\'s clapper melted down and beaten into his helm, so that the bell could never ring while he lived. When he walks, the helm hums.',take:'The bell rang once, for the king who never was.',spare:'He keeps his watch still, and no longer asks who you are.'},
 gnasher:{name:'Gnasher, the Prince\'s Hound',desc:'Largest of the royal hounds. It will take meat from no hand but its master\'s, and it has not stopped howling since Corran.\n\nThe Prince raised it from the runt of the litter, on scraps from his own plate and coals from his own hearth. It grew as his war grew.',take:'It closed its eyes when you reached for the flame.',spare:'It lies in the pit still, its tail stirring whenever you pass.'}
};
const ARMS=[
 {id:'sword',name:'Rusted Longsword',have:s=>true,desc:'In your hand when you woke. Old steel, carefully kept, its edge notched by a great many battles. You do not remember any of them.\nSkill (Soul): Ember Rise, a rising flame-slash.'},
 {id:'shield',name:'Scorched Shield',have:s=>true,desc:'A knight\'s shield. Whatever sigil it once bore has been burned away. Only scorch marks remain where the emblem was.\nBlock to reduce damage. Block at the last moment to parry.'},
 {id:'bow',name:"Hunter's Bow",have:s=>s.hasBow,desc:'A Dawnguard longbow found in the Blackwheat Fields. Its owner did not need it any more.'},
 {id:'greatsword',name:'Tollbreaker',have:s=>s.weapons.includes('greatsword'),desc:'Forged from the cracked coronation bell. Slow and crushing; it breaks shields.\nSkill: Cinder Quake, a slam that sends fire racing along the ground.'},
 {id:'spear',name:'Houndfang',have:s=>s.weapons.includes('spear'),desc:'Carved from the great hound\'s fang. Long reach and quick thrusts. It still smells of its master.\nSkill: Hound\'s Lunge, a charging flurry.'},
 {id:'draught',name:'Ember Draught',have:s=>true,desc:'A measure of shrine-fire, carried in a clay flask. Drinking it mends the body. The shrines refill them when you rest.'},
 {id:'fragment',name:'Ember Fragment',have:s=>Object.keys(s.items).some(k=>k.startsWith('frag')),desc:'A sliver of old fire, warm as a heartbeat. Each one found adds an Ember Draught.'},
 {id:'ascent',name:'Ember of Ascent',have:s=>s.hasDJ,desc:'Taken back from the Shepherd. Your legs remember a lightness you never learned.\nDouble jump.'},
 {id:'shadow',name:'Ember of Shadow',have:s=>s.hasDash,desc:'Taken back from the Witch. Shadow answers you like an old servant.\nAir dash, and pass through Shadow Veils.'},
 {id:'oathember',name:'Oath-Ember',have:s=>s.oathEmber,desc:'From the Bridge-Ward\'s fist. A coal that has been held so long it no longer knows how to go out.\nBlocking drains less stamina; every parry restores 12 stamina.'}];
const SHOP=[
 {id:'vessel',name:'Ember Vessel',desc:'+1 Ember Draught (healing charge)',cost:320},
 {id:'charm',name:'Ashen Charm',desc:'+15 max stamina',cost:380},
 {id:'whet',name:'Dawnsteel Whetstone',desc:'+12% damage with all weapons',cost:520}];
const BOSSLINES={
 captain:{intro:[['Captain Garran','Halt. This bridge is closed, by order of the crown.'],['Captain Garran','Three years I have held it. No one leaves the March. No one comes in.'],['Captain Garran','He told me to hold it until he came back across. I will hold.']],
  kneel:[['Captain Garran','...You fight like the old guard did. Like the men who taught me.'],['Captain Garran','Finish it, or don\'t. The bridge is yours either way.']],
  take:[['Captain Garran','Then... I am relieved of my post.'],['','His fire leaves him like a held breath. His fist opens for the first time in three years. The coal inside it is cold.']],
  spare:[['Captain Garran','You would leave me my oath?'],['Captain Garran','Then I will keep the bridge a while longer. Go on. I will not stop you.'],['','He presses something into your hand: a coal, still warm. He keeps the one in his fist.']]},
 brann:{intro:[['Brann','My flock... all burned. Every one.'],['Brann','I smell it on you. Smoke and iron. The smell of that night.'],['Brann','You\'ve come for the flame. Then take it, if you can!']],
  kneel:[['Brann','Ahh. You\'re strong. Stronger than I remember.'],['Brann','Go on, then. The flame inside me is yours. It always was.']],
  take:[['Brann','It goes back... to where it came from...'],['','The fire inside Brann rises and flows into your chest. It does not feel stolen. It feels returned.']],
  spare:[['Brann','You... leave it with me? Then I\'ll keep it warm. For you.'],['','Brann sinks down among the ashes of his flock. A thread of fire still passes from him into you. Enough to remember how to rise.']]},
 sallow:{intro:[['Mother Sallow','Well, well. The little lamb comes home to the mill.'],['Mother Sallow','Do you know what you are, lamb? No? Oh, how delicious.'],['Mother Sallow','I won\'t spoil it. Come. Let Mother sing you back to sleep.']],
  kneel:[['Mother Sallow','Enough, enough! Hee... you always did play rough.'],['Mother Sallow','Our bargain is kept, lamb. Take your piece back. Or are you feeling... merciful? That would be new.']],
  take:[['Mother Sallow','Hurry east, lamb. The Dawn is coming for you.'],['Mother Sallow','...Or are you coming for the Dawn? Hee... hee...']],
  spare:[['Mother Sallow','Mercy? From you? Hee... hee! Oh, the March has changed you.'],['Mother Sallow','Your piece goes with you all the same. A bargain is a bargain. We\'ll meet again, lamb.']]},
 ossian:{intro:[['Ser Ossian','Halt. This bell rang once, for the crowning of Prince Varek.'],['Ser Ossian','I swore it would never ring again. Not for him. Not for anyone.'],['Ser Ossian','Turn back, stranger. Or show me your face.']],
  kneel:[['Ser Ossian','You fight... just as he did...'],['Ser Ossian','No. It cannot be. Finish it, whoever you are.']],
  take:[['Ser Ossian','Then let it ring. Let it ring for the king who never was...'],['','The great bell tolls once, long and low, across the burning March.']],
  spare:[['Ser Ossian','...You stay your hand?'],['Ser Ossian','Take the blade, then. I have no more use for it. I will keep my watch.']]},
 gnasher:{intro:[['','Something huge stirs in the dark. It sniffs the air, and goes very still.'],['','For a moment, its tail moves. Then it bares its teeth.']],
  kneel:[['','The great hound drops to the ground and whimpers, as though it has waited for you a long, long time.']],
  take:[['','It closes its eyes when you reach for the flame. It does not rise again.']],
  spare:[['','You leave it be. The hound watches you with its old, burning eyes, and does not follow.']]}
};
const REWARDS={
 captain:{name:'Oath-Ember',desc:'A coal from the Prince\'s fire, kept burning in a soldier\'s fist for three years. It will not go out.',gain:'OATH-EMBER: blocking drains less stamina, and every parry restores 12 stamina.',take:'+20 max HP, +8% damage',takeApply(s){s.bonusHp+=20;s.bonusDmg=(s.bonusDmg||0)+.08},apply(s){s.oathEmber=true}},
 brann:{name:'Ember of Ascent',desc:'Your legs remember a lightness you never learned.',gain:'DOUBLE JUMP: press Jump again in mid-air.',take:'+20 max HP',takeApply(s){s.bonusHp+=20},apply(s){s.hasDJ=true}},
 sallow:{name:'Ember of Shadow',desc:'Shadow answers you like an old servant.',gain:'SHADOW DASH: press Roll in mid-air. Dash or roll through Shadow Veils.',take:'+15 stamina, +8% damage',takeApply(s){s.bonusSt+=15;s.bonusDmg=(s.bonusDmg||0)+.08},apply(s){s.hasDash=true}},
 ossian:{name:'Tollbreaker',desc:'A greatsword forged from the cracked coronation bell. Slow and crushing. It breaks shields.',gain:'New weapon (Swap Weapon to change). Skill: Cinder Quake.',take:'+1 Ember Draught',takeApply(s){s.maxFlasks++;s.flasks=s.maxFlasks},apply(s){if(!s.weapons.includes('greatsword'))s.weapons.push('greatsword')}},
 gnasher:{name:'Houndfang',desc:'A spear carved from the great hound\'s fang. It still smells of its master.',gain:'New weapon (Swap Weapon to change). Long reach. Skill: Hound\'s Lunge.',take:'+25 max HP',takeApply(s){s.bonusHp+=25},apply(s){if(!s.weapons.includes('spear'))s.weapons.push('spear')}}
};
const TALENTS=[
 {branch:'Oath',color:'#9ab4e0',items:[
  {id:'o1',name:'Steady Guard',desc:'Blocking costs 30% less stamina.'},
  {id:'o2',name:'Riposte',desc:'After a parry, your next attack deals +60% damage.'},
  {id:'o3',name:'Iron Will',desc:'+15% max health.'},
  {id:'o4',name:'Bulwark',desc:'Wider parry window. Parries restore 8% health.'}]},
 {branch:'Cinder',color:'#ff9a4a',items:[
  {id:'c1',name:'Kindling',desc:'Gain 40% more Soul from hits.'},
  {id:'c2',name:'Burning Edge',desc:'Melee hits have a 20% chance to set foes alight.'},
  {id:'c3',name:'Hearthfire',desc:'Ember Draughts heal 25% more.'},
  {id:'c4',name:'Ember Surge',desc:'Skills cost 30 Soul and hit 25% harder.'}]},
 {branch:'Hunt',color:'#8fd0a0',items:[
  {id:'h1',name:'Light Step',desc:'Rolls cost 30% less stamina and protect you longer.'},
  {id:'h2',name:'Quiver',desc:'The bow costs no stamina. Arrows deal +30% damage.'},
  {id:'h3',name:'Second Wind',desc:'Stamina recovers 25% faster.'},
  {id:'h4',name:'Shadowstep',desc:'Rolling through an attack makes your next attack deal +50%.'}]}];
const INTRO=['The March of Elmorra was a land of wheat and bells.','Then Prince Varek came with fire and iron, and the March burned.','For three years his war devoured the land. His Loyalists razed the villages. His witches woke the dead.','At last a hero rose. Aldren of the Dawnguard: the Dawnblade.',
 'On the walls of Corran, the Dawnblade and the Prince met at last. Steel rang. Fire rose. Both of them fell into the smoke.','Neither was ever found.','Now the Prince\'s creatures hold the March, each guarding a stolen flame. And the people whisper that the hero will return.','Deep beneath the ash, in a tomb with no name, a knight wakes.'];
const WAKE=['You wake in the dark. You do not remember your name. You do not remember dying.','Only a fire in your chest, like a coal that refuses to go out. And one certainty: you have unfinished business.'];
const VISION=['A memory surfaces through the smoke.','Rain on a broken castle wall. A city burning far below.','A knight stands over you, his blade so bright you cannot see his face.','"It ends here," he says.','Cold steel. Falling. Darkness.','You remember now how you died. You do not remember who killed you.'];
const TIPS={
 soul:'Hits fill your Soul. Spend it on your weapon skill: {skill}',
 drop:'Hold {down} and press {jump} to drop through planks.',
 peril:'A red ! means the attack cannot be blocked. Roll through it or get clear.',
 talent:'An Ember Sigil gave you a talent point. Spend it at a shrine, or under Talents in {map}. Shrines can also reset your talents.'
};
// On-screen tutorial prompts in the first areas: [tile column, text with {action} glyphs]
const TUTORIAL={
 crypt:[[7,'{left}{right}  Move'],[13,'{jump}  Jump.  Hold it to jump higher.'],[21,'{dodge}  Roll.  Nothing can touch you mid-roll.'],[28,'{attack}  Light attack.  Press again to chain a combo.  Hold {up} for a rising slash.'],[33,'{block}  Block.  Raise it just as a blow lands to Parry.']],
 catacombs:[[3,'{heavy}  Heavy attack.  Slower, but it hits hard and breaks guards.'],[8,'{jump}  Leap the spikes.'],[22,'{heal}  Drink an Ember Draught to heal.'],[30,'{skill}  Weapon skill.  Costs Soul, earned by landing hits.'],[38,'Some ledges are out of reach. For now.']],
 village:[[4,'{interact}  Talk, read and rest      {map}  Map & journal      {pause}  Pause']]};
