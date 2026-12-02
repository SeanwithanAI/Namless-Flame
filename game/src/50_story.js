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
 chapter2:['The road east is drowned. Black water stretches to the horizon, broken only by the spires of a sunken town.','Beyond it, on a cliff above the sea, the Prince\'s castle waits. Whatever was taken from you, the rest of it lies that way.','The coast road runs on along the shore, toward Saltmere.'],
 road_boat:['A small boat tied to a drowned fence post. Inside lies a Dawnguard cloak, folded with care, and a whetstone still warm from someone\'s hand.','Bootprints lead from the boat into the black water, heading east.','Someone came through here not long ago. Someone in a hurry.']
};
const LORE_META={chapel_hymn:['The Open Hymnal','book'],chapel_hearth:['Altar of the First Fire','tablet'],under_note:["A Monk's Last Notes",'book'],under_urns:['Ash Urns','urns'],camp_orders:['Vanguard Orders','sign'],camp_tent:['The Command Tent','tent'],bridge_plaque:["Edmar's Plaque",'tablet'],bridge_ledger:["Toll-Keeper's Ledger",'book'],warden_mask:["Warden's Mask",'mask'],loyalist_oath:["Loyalist's Oath-Book",'book'],tomb:['Cracked Sarcophagus','tomb'],crypt_offering:['Grave Offerings','offering'],crypt_epitaph:['Defaced Epitaph','tablet'],names:['Names on the Wall','tablet'],cata_hearth:['Carving of the Hearth','tablet'],cata_ledger:['Ossuary Ledger','book'],
 vil_board:['Notice Board','board'],vil_chair:['The Empty Chair','chair'],vil_memorial:['Wenhollow Memorial','memorial'],proclaim:['Royal Proclamation','sign'],fields_scarecrow:['The Dawn Scarecrow','scarecrow'],fields_cart:['Overturned Cart','cart'],
 shepherd:["A Child's Drawing",'sign'],fields_pen:['Burned Sheep Pen','posts'],brann_bell:["Shepherd's Bell",'smallbell'],bellnote:["Bellringer's Log",'book'],tower_portrait:['Slashed Portrait','portrait'],belfry_bell:['The Coronation Bell','tablet'],
 wish:['Wishing Coins','note'],well_toy:['Wooden Knight','toy'],kennellog:["Kennelmaster's Ledger",'book'],kennel_collar:['Great Collar','collar'],pit_bones:['Gnawed Shields','bones'],road_vanguard:['Fallen Vanguard','bones'],road_sign:['Crossroads Sign','sign'],
 miller:["Miller's Note",'note'],mill_loft:["Children's Drawings",'note'],mill_contract:['Charred Contract','note'],sallow_lullaby:['Scratched Lullaby','tablet'],chapter2:['The Drowned Road','sign'],road_boat:['Moored Boat','boat']};
const EXTRA_LORE={loft:[['loft_roll',6]],crypt:[['crypt_offering',9],['crypt_epitaph',11]],catacombs:[['cata_hearth',5],['cata_ledger',43]],village:[['vil_board',14],['vil_chair',25],['vil_memorial',58]],
 tower:[['tower_portrait',16]],belfry:[['belfry_bell',6]],well:[['well_toy',12]],kennels:[['kennel_collar',46]],pit:[['pit_bones',8]],fields1:[['fields_scarecrow',33],['fields_cart',52]],
 fields2:[['fields_pen',8],['loyalist_oath',22]],brann:[['brann_bell',6]],millroad:[['road_vanguard',7],['warden_mask',27],['road_sign',46]],mill:[['mill_loft',6],['mill_contract',28]],sallow:[['sallow_lullaby',6]],roadsend:[['road_boat',10]]};
// Ember Sigils: each grants one talent point. [id, column, stand row] in that room.
const EXTRA_ITEMS={village:[['gsig_village',54,0,'sigil3']],kennels:[['gsig_kennels',30,12,'sigil3']],strand:[['arm_oilskin',45,12,'armour'],['gsig_strand',30,15,'sigil3']],nave:[['gsig_nave',25,15,'sigil3']],gallery:[['gsig_gallery',34,9,'sigil3']],camp:[['arm_brigandine',24,14,'armour'],['sigil_camp',45,7,'sigil']],flagship:[['sigil_flag',21,9,'sigil']],saltgate:[['sigil_salt',30,8,'sigil']],reliquary:[['sigil_reliq',28,14,'sigil']],bailey:[['arm_loyalist',22,9,'armour'],['sigil_bailey',50,6,'sigil']],well:[['sigil_well',14,2],['ore_well',6,5,'ore']],tower:[['sigil_tower',4,12],['ore_tower',10,3,'ore']],fields2:[['sigil_rise',14,25]],millroad:[['sigil_road',37,8]],
 chapel:[['sigil_chapel',30,8]],undercroft:[['arm_ashcloth',10,7,'armour'],['sigil_under',27,7]],bridge:[['sigil_bridge',10,19]],
 fleet:[['sigil_fleet',11,2],['ore_fleet',29,5,'ore']],drowned:[['sigil_drowned',44,11]],stair:[['sigil_stair',2,16]],
 highpass:[['sigil_pass',20,1]],whitewood:[['gsig_wood',34,14,'sigil3'],['sigil_wood',25,4],['ore_wood',47,12,'ore']],cellars:[['arm_penitent',17,8,'armour'],['sigil_cellar',3,14]],belltower:[['sigil_bell',6,15]],frozenstair:[['gsig_frozen',23,12,'sigil3'],['ore_frozen',44,10,'ore']],cloister:[['sigil_cloister',25,10,'sigil'],['wpn_scythe',6,10,'weapon'],['ore_cloister',31,6,'ore']],
 // Cinder Ore: three hidden in each chapter (and one from every boss), enough to fully reinforce about one weapon
 catacombs:[['sigil_cata',34,11,'sigil'],['ore_cata',39,6,'ore']],belfry:[],docks:[['gsig_docks',32,15,'sigil3'],['ore_docks',12,4,'ore'],['wpn_daggers',49,12,'weapon']],harbour:[['ore_harbour',9,8,'ore']]};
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
 penitent:{name:'Penitent',desc:'Monks of Hallowmere who chained themselves in the cold after the Abbot walked into the glacier. They do penance for a sin none of them will name.'+'\n\n'+'They swing the iron flails they use on their own backs. Hurt one badly and it remembers its guilt: it rages, faster and without rest. Finish it before then, or back off and wait.'},
 wolf:{name:'White Wolf',desc:'The wolves of the high pass, white as the snow they hunt in. The monks fed them in hard winters. Nobody feeds them now.'+'\n\n'+'They feint: a hop back, then the real lunge. Do not roll at the first move.'},
 wraith:{name:'Rime Wraith',desc:'What is left of travellers who froze on the pass with the Prince\'s fire in them. The fire kept them from going home, and the cold kept the rest.'+'\n\n'+'They hang back and throw shards of ice in threes, and dive when you come close. Bring them down with arrows or a rising slash.'},
 pathfinder:{name:'Dawnguard Pathfinder',desc:'The Dawnguard\'s mountain scouts, in furs over their sun-gilt mail. They went up to Hallowmere with Aldren a month ago.'+'\n\n'+'Their orders have changed since the coast. They do not hesitate any more. A crossbow at range, a hand-axe up close.'},
 deckhand:{name:'Drowned Deckhand',desc:'Sailors of Admiral Morrow\'s fleet, who went down with their ships across the mouth of Saltmere harbour. They still coil rope that rotted years ago, and still keep watch for sails.'+'\n\n'+'The sea took their breath; the Prince\'s fire kept the rest. Where the spark should have flown home, it sank with them, and it burns cold and green behind their eyes. Their leaping chop is slow to land. Step back, then answer.'},
 acolyte:{name:'Choir Acolyte',desc:'Children of the cathedral choir, who sang the coronation hymn for Prince Varek and were singing again the night the sea came over the wall.'+'\n\n'+'Their Matron told them not to stop, and they did not. Their voices carry notes that drift after you like cold lanterns, and when you come too close they sing all at once. You cannot block a hymn. Get clear of it.'},
 lamprey:{name:'Lamprey',desc:'Long, eyeless eels that crowd the drowned halls. Fishermen say they came in on the tide the night the cathedral sank, drawn by the sparks of the dead.'+'\n\n'+'They feed on the warmth of anything that swims. Sparks are warmest of all, and yours is very warm. Watch for the mouth opening: it lunges a heartbeat later.'},
 sentry:{name:'Dawnguard Sentry',desc:'Living soldiers of the Dawnguard vanguard, posted along the coast road by orders signed "A.". They are the first living soldiers you have met since you woke.'+'\n\n'+'Every one of them hesitates the first time it sees you, spear lowered as if it knows you. Then the orders win. Their shield bash cannot be blocked; their guard breaks under a heavy blow.'},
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
// what you read when you pick up a weapon (60_game.js)
const WEAPON_FIND={daggers:'Two gutting knives in an oilskin roll, left on the dock for someone who never came back for them.',scythe:'A grave-digger\'s scythe, frozen to the cloister wall. It comes away in your hands as if it had been waiting.'};
const ARMOUR_FIND={ashcloth:'Grey grave-wrappings, wound tight and dry, left folded on a step of the undercroft as if for someone expected.',
 brigandine:'A Dawnguard soldier\'s riveted coat, left hanging on a tent pole. The rivets still shine.',oilskin:'A long oiled coat that the sea has not managed to soak through.',
 penitent:'A shirt of fine mail, cold enough to burn, left where a monk took it off to walk into the ice.',loyalist:'Black plate with gold at the edges, laid out on the bailey wall as if its owner meant to come back for it.'};
const WEIGHT_DESC=['Light: rolls stay quick.','Medium: rolls are a little shorter and cost more stamina.','Heavy: short rolls, slower running and stamina, but hits barely move or stun you.'];
const ARMS=[
 {id:'sword',name:'Rusted Longsword',have:s=>true,desc:'In your hand when you woke. Old steel, carefully kept, its edge notched by a great many battles. You do not remember any of them.\nSkill (Soul): Ember Rise, a rising flame-slash.'},
 {id:'shield',name:'Scorched Shield',have:s=>true,desc:'A knight\'s shield. Whatever sigil it once bore has been burned away. Only scorch marks remain where the emblem was.\nBlock to reduce damage. Block at the last moment to parry.'},
 {id:'bow',name:"Hunter's Bow",have:s=>s.hasBow,desc:'A Dawnguard longbow found in the Blackwheat Fields. Its owner did not need it any more.'},
 {id:'greatsword',name:'Tollbreaker',have:s=>s.weapons.includes('greatsword'),desc:'Forged from the cracked coronation bell. Slow and crushing; it breaks shields.\nSkill: Cinder Quake, a slam that sends fire racing along the ground.'},
 {id:'spear',name:'Houndfang',have:s=>s.weapons.includes('spear'),desc:'Carved from the great hound\'s fang. Long reach and quick thrusts. It still smells of its master.\nSkill: Hound\'s Lunge, a charging flurry.'},
 {id:'daggers',name:'Saltfangs',have:s=>s.weapons.includes('daggers'),desc:'A pair of gutting knives, found on the Saltmere docks. Smugglers\' blades, quick and quiet. Every cut lands twice.\nSkill: Undertow, a back-flip that throws three knives.'},
 {id:'scythe',name:'Rimereaper',have:s=>s.weapons.includes('scythe'),desc:'A grave-digger\'s scythe from the Hallowmere cloister, its blade rimed white. Wide sweeps that catch what is behind you.\nSkill: Grave Wind, a spinning advance.'},
 {id:'fists',name:'Forgehands',have:s=>s.weapons.includes('fists'),desc:'Smith\'s gauntlets with coals set in the knuckles, bought from Pell. Five quick blows and an uppercut; the heavy blow bursts.\nSkill: Ember Burst, an explosion all around you.'},
 {id:'tunic',name:"Traveller's Tunic",have:s=>true,desc:'What you woke in: a plain travelling tunic and a crimson scarf. No protection, no weight.'},
 {id:'ashcloth',name:'Ashcloth Wraps',have:s=>(s.armours||[]).includes('ashcloth'),desc:'Grey grave-wrappings, wound tight. Light enough that you roll a moment longer out of harm\'s way.'},
 {id:'oilskin',name:'Saltmere Oilskin',have:s=>(s.armours||[]).includes('oilskin'),desc:'A long oiled sailor\'s coat from the Drowned Strand. You swim faster in it.'},
 {id:'brigandine',name:'Dawnguard Brigandine',have:s=>(s.armours||[]).includes('brigandine'),desc:'A riveted leather coat from the Dawnguard camp, steel plates sewn inside.'},
 {id:'penitent',name:"Penitent's Mail",have:s=>(s.armours||[]).includes('penitent'),desc:'Fine mail from the glacier cellars, cold as the ice it came from. The freezing wind bites less.'},
 {id:'bellward',name:'Bellwarden Plate',have:s=>(s.armours||[]).includes('bellward'),desc:'Steel plate with bell-bronze trim, the kind the Bell-Knights wore. Pell will not say where he got it.'},
 {id:'loyalist',name:'Loyalist Plate',have:s=>(s.armours||[]).includes('loyalist'),desc:'Blackened plate edged in gold, from the castle\'s last defenders.'},
 {id:'draught',name:'Ember Draught',have:s=>true,desc:'A measure of shrine-fire, carried in a clay flask. Drinking it mends the body. The shrines refill them when you rest.'},
 {id:'fragment',name:'Ember Fragment',have:s=>Object.keys(s.items).some(k=>k.startsWith('frag')),desc:'A sliver of old fire, warm as a heartbeat. Each one found adds an Ember Draught.'},
 {id:'ascent',name:'Ember of Ascent',have:s=>s.hasDJ,desc:'Taken back from the Shepherd. Your legs remember a lightness you never learned.\nDouble jump.'},
 {id:'shadow',name:'Ember of Shadow',have:s=>s.hasDash,desc:'Taken back from the Witch. Shadow answers you like an old servant.\nAir dash, and pass through Shadow Veils.'},
 {id:'oathember',name:'Oath-Ember',have:s=>s.oathEmber,desc:'From the Bridge-Ward\'s fist. A coal that has been held so long it no longer knows how to go out.\nBlocking drains less stamina; every parry restores 12 stamina.'},
 {id:'hook',name:'Boarding Hook',have:s=>s.hasGrapple,desc:'Admiral Morrow\'s iron hook on its chain, still wet.\nGrapple: {grapple} near an iron ring hauls you to it.'},
 {id:'breath',name:"Choir's Breath",have:s=>s.hasDive,desc:'Cold water-light from the drowned choir, held in the chest like a long note.\nDive: swim underwater. Hold {down} to go under.'},
 {id:'grip',name:"Penitent's Grip",have:s=>s.hasClimb,desc:'The Abbot\'s frozen penance, given up to you. Your hands find holds in bare stone.\nWall climb: hold toward a wall in mid-air to cling; {jump} leaps off it.'},
 {id:'rime',name:'Rimehart Ember',have:s=>s.hasShield,desc:'The fire from the white stag\'s antlers. It sits around you like a cloak.\nEmber shield: melts ice walls and turns the freezing wind.'},
 {id:'lantern',name:'Lantern-Ember',have:s=>!!s.bosses.elda,desc:'A coal from the great lamp of Saltmere, still giving off a little light.'},
 {id:'pearl',name:"Gullet's Pearl",have:s=>!!s.bosses.gullet,desc:'A pearl the size of a fist, with a spark caught inside it like a fly in amber.'},
 {id:'satchel',name:"Smuggler's Satchel",have:s=>!!s.bosses.twins,desc:'Oiled leather, full of sealed letters with a horned crown on the wax. You have not opened them.'},
 {id:'ore',name:'Cinder Ore',have:s=>s.ore>0||Object.values(s.wlv||{}).some(Boolean),desc:'Dark ore, warm to the touch. Every guardian leaves a piece of it behind; more lies hidden.\nReinforce a weapon with it at a shrine.'}];
// Inventory sections: what each ARMS entry is filed under
const INV_CAT={tunic:'Armour',ashcloth:'Armour',oilskin:'Armour',brigandine:'Armour',penitent:'Armour',bellward:'Armour',loyalist:'Armour',sword:'Weapons',greatsword:'Weapons',spear:'Weapons',daggers:'Weapons',scythe:'Weapons',fists:'Weapons',shield:'Weapons',bow:'Tools',hook:'Tools',breath:'Embers',grip:'Tools',rime:'Embers',ascent:'Embers',shadow:'Embers',
 oathember:'Keepsakes',lantern:'Keepsakes',pearl:'Keepsakes',satchel:'Keepsakes',draught:'Supplies',fragment:'Supplies',ore:'Supplies'};
const INV_ORDER=['Weapons','Armour','Tools','Embers','Keepsakes','Supplies'];
// Pell's wares. 'st' is the story stage (bosses of note beaten) at which he has it; each is sold once.
const SHOP=[
 {id:'vessel',name:'Ember Vessel',desc:'+1 Ember Draught (healing charge)',cost:320,st:0},
 {id:'charm',name:'Ashen Charm',desc:'+15 max stamina',cost:380,st:0},
 {id:'fists',name:'Forgehands',desc:'A new weapon: ember gauntlets',cost:900,st:1,weapon:'fists'},
 {id:'whet',name:'Dawnsteel Whetstone',desc:'+12% damage with all weapons',cost:520,st:0},
 {id:'ore1',name:'Cinder Ore',desc:'Reinforces a weapon at a shrine',cost:700,st:1,ore:1},
 {id:'vessel2',name:'Grey Vessel',desc:'+1 Ember Draught',cost:1500,st:2},
 {id:'bellward',name:'Bellwarden Plate',desc:'Heavy armour: much less damage, slower rolls',cost:2400,st:2,armour:'bellward'},
 {id:'charm2',name:'Saltmere Charm',desc:'+20 max stamina',cost:1300,st:2},
 {id:'ore2',name:'Cinder Ore',desc:'Reinforces a weapon at a shrine',cost:1100,st:2,ore:1},
 {id:'whet2',name:'Tidewrought Whetstone',desc:'+8% damage with all weapons',cost:2600,st:4},
 {id:'ore3',name:'Cinder Ore',desc:'Reinforces a weapon at a shrine',cost:1800,st:4,ore:1},
 {id:'vessel3',name:'Hallowmere Vessel',desc:'+1 Ember Draught',cost:3400,st:5},
 {id:'ore4',name:'Cinder Ore',desc:'Reinforces a weapon at a shrine',cost:2600,st:5,ore:1}];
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
 ossian:{name:'Tollbreaker',desc:'A greatsword forged from the cracked coronation bell. Slow and crushing. It breaks shields.',gain:'New weapon. Equip it from the Inventory ({map}). Skill: Cinder Quake.',take:'+1 Ember Draught',takeApply(s){addFlask(s)},apply(s){if(!s.weapons.includes('greatsword'))s.weapons.push('greatsword')}},
 gnasher:{name:'Houndfang',desc:'A spear carved from the great hound\'s fang. It still smells of its master.',gain:'New weapon. Equip it from the Inventory ({map}). Long reach. Skill: Hound\'s Lunge.',take:'+25 max HP',takeApply(s){s.bonusHp+=25},apply(s){if(!s.weapons.includes('spear'))s.weapons.push('spear')}}
};
const TALENTS=[
 {branch:'Oath',color:'#9ab4e0',items:[
  {id:'o1',name:'Steady Guard',desc:'Blocking costs 30% less stamina.'},
  {id:'o2',name:'Riposte',desc:'After a parry, your next attack deals +60% damage.'},
  {id:'o3',name:'Iron Will',desc:'+15% max health.'},
  {id:'o4',name:'Bulwark',desc:'Wider parry window. Parries restore 8% health.'},
  {id:'o5',name:'Unbroken',desc:'Once between rests, a killing blow leaves you standing on 1 health.'}]},
 {branch:'Cinder',color:'#ff9a4a',items:[
  {id:'c1',name:'Kindling',desc:'Gain 40% more Soul from hits.'},
  {id:'c2',name:'Burning Edge',desc:'Melee hits have a 20% chance to set foes alight.'},
  {id:'c3',name:'Hearthfire',desc:'Ember Draughts heal 25% more.'},
  {id:'c4',name:'Ember Surge',desc:'Skills cost 30 Soul and hit 25% harder.'},
  {id:'c5',name:'Pyre',desc:'Heavy attacks and plunges set foes alight. Burning foes take 15% more damage.'}]},
 {branch:'Hunt',color:'#8fd0a0',items:[
  {id:'h1',name:'Light Step',desc:'Rolls cost 30% less stamina and protect you longer.'},
  {id:'h2',name:'Quiver',desc:'The bow costs no stamina. Arrows deal +30% damage.'},
  {id:'h3',name:'Second Wind',desc:'Stamina recovers 25% faster.'},
  {id:'h4',name:'Shadowstep',desc:'Rolling through an attack makes your next attack deal +50%.'},
  {id:'h5',name:'Predator',desc:'Rolling through an attack restores 15 stamina, and your next roll is free.'}]}];
// Talent point cost by tier: the first two cost 1, the next two 2, the capstone 3. 27 points buy everything; the game has fewer.
const TALENT_COST=[1,1,2,2,3];
const INTRO=['The March of Elmorra was a land of wheat and bells.','Then Prince Varek came with fire and iron, and the March burned.','For three years his war devoured the land. His Loyalists razed the villages. His witches woke the dead.','At last a hero rose. Aldren of the Dawnguard: the Dawnblade.',
 'On the walls of Corran, the Dawnblade and the Prince met at last. Steel rang. Fire rose. Both of them fell into the smoke.','Neither was ever found.','Now the Prince\'s creatures hold the March, each guarding a stolen flame. And the people whisper that the hero will return.','Deep beneath the ash, in a tomb with no name, a knight wakes.'];
const WAKE=['You wake in the dark. You do not remember your name. You do not remember dying.','Only a fire in your chest, like a coal that refuses to go out. And one certainty: you have unfinished business.'];
const VISION=['A memory surfaces through the smoke.','Rain on a broken castle wall. A city burning far below.','A knight stands over you, his blade so bright you cannot see his face.','"It ends here," he says.','Cold steel. Falling. Darkness.','You remember now how you died. You do not remember who killed you.'];
// What a Dawnguard Sentry says when it first sees you, before its orders win
const SENTRY_LINES=['...Commander?','Wait. That hair...','Hold! ...No. Orders are orders.','Is it him? Then why does he burn?','Gods. It can\'t be.'];
// What Saint Elda says to her lamp when she forgets the fight
const ELDA_CALLS=['Little one? Have you eaten?','There, there. The light is on. Come home.','You always were afraid of the dark.'];
const TIPS={
 soul:'Hits fill your Soul. Spend it on your weapon skill: {skill}',
 drop:'Hold {down} and press {jump} to drop through planks.',
 cold:'The wind up here freezes. It wears you down and stops your stamina from coming back. Keep moving.',
 climb:'Hold toward a wall in mid-air to cling to it, and press {jump} to leap off it.',
 shield:'Your ember shield melts ice and turns the freezing wind.',
 deep:'The water is too deep. Without a way to dive, it throws you back to the surface.',
 grapple:'Press {grapple} near an iron ring to haul yourself to it. Press {jump} to let go early.',
 dive:'Hold {down} to dive and swim. {dodge} is a burst of speed underwater.',
 peril:'A red ! means the attack cannot be blocked. Roll through it or get clear.',
 talent:'An Ember Sigil gave you a talent point. Spend it at a shrine, or under Talents in {map}. Shrines can also reset your talents.'
};
// On-screen tutorial prompts in the first areas: [tile column, text with {action} glyphs]
const TUTORIAL={
 // The tomb teaches movement only, and only after a few steps of quiet; combat is taught in the catacombs.
 crypt:[[14,'{left}{right}  Move'],[19,'{jump}  Jump.  Hold it to jump higher.'],[28,'{dodge}  Roll.  Nothing can touch you mid-roll.']],
 catacombs:[[3,'{attack}  Light attack.  Press again to chain a combo.  Hold {up} for a rising slash.'],[9,'{jump}  Leap the spikes.'],[23,'{block}  Block.  Raise it just as a blow lands to Parry.'],[31,'{heavy}  Heavy attack.  Slower, but it hits hard and breaks guards.'],
  [40,'{heal}  Heal with an Ember Draught.    {skill}  Weapon skill: costs Soul, which landing hits fills.'],[47,'Some ledges are out of reach. For now.']],
 village:[[4,'{interact}  Talk, read and rest      {map}  Map & journal      {pause}  Pause']]};

// =============== CHAPTER II: THE DROWNED COAST ===============
// Twist hints stay at "noticeable": soldiers hesitate, the relic burns, people remember a boy. Nothing here says who you are.
Object.assign(LORE,{
 strand_boots:['Bootprints in the wet sand, heading east. Heavy, steel-shod, one foot dragging a little.','Beside them, a cloak pin shaped like a rising sun, dropped and not picked up. Whoever wore it was in a hurry.'],
 strand_orders:['Orders, nailed to a post and sealed in wax:','"To every post on the coast road. A knight with ash-white hair will come east from the March. He is not what he seems. Do not speak with him. Do not let him near the lighthouse. Hold the road. — A."','Someone has scratched underneath, in a different hand: "Why does the Commander want us to fight HIM?"'],
 salt_notice:['A harbour notice, stiff with salt:','"BY ORDER OF ADMIRAL MORROW, IN THE NAME OF HIS HIGHNESS: The harbour is closed. No vessel will leave. No vessel will enter. This is for your safety."','Underneath, chalked: "Whose safety?"'],
 docks_ledger:['The harbourmaster\'s ledger, open to its last page:','"Dawnguard fleet sighted at dusk, forty sail. At midnight the Admiral took the Prince\'s fleet out and sank it across the harbour mouth, every ship, with every man aboard who would not leave her. He would not leave his.','The sea came over the wall before morning. God keep the cathedral."'],
 fleet_log:['Admiral Morrow\'s log, the ink run with seawater:','"He gave the order himself: let no ship reach the castle. Nineteen years old. I have known him since he was six and fell asleep in my crow\'s nest.','I did not ask him why. A man does not ask a boy why he looks so tired. I will hold the harbour."'],
 cliff_cairn:['A cairn of stones above the sea, one for each drowned sailor. Someone still adds to it.','The newest stone has no name. Only a small sun, scratched with a knife.'],
 nave_relic:['The Hearth-Lamp: the oldest relic of the faith, a bronze lamp said to hold a spark of the First Fire.','You reach out to touch it, as every pilgrim has for a thousand years.','It burns you. Not warm: burns, as if it knows you, and does not want to.','A plaque below reads: "It has never harmed a pilgrim."'],
 nave_hymn:['The coronation hymn, seventeen verses, one for every year of King Edmar\'s peace.','The last verse is torn from the book. In its place, in a woman\'s firm hand: "Not yet."'],
 loft_roll:['The choir roll, every name in a child\'s round hand. Thirty names.','At the bottom, in the Matron\'s writing: "Keep singing. The sea is only loud. It cannot hurt a song."'],
 drowned_font:['The baptismal font, under twenty feet of water. Coins still lie in it, green with age.','One coin is gold, stamped with a horned crown. Someone threw a royal coin in here and made a wish.'],
 tide_letters:['A smuggler\'s satchel, oiled against the sea. The letters inside are sealed with a horned crown. One is open:','"Nurse. I am well. I am not well. I do not sleep. Do not come to the castle, whatever you hear. Keep the light on. — V."'],
 grotto_tally:['Tallies scratched in the rock, two columns: NESS and ODO.','Ness is winning. In the margin, in the other hand: "she cheats".'],
 harbour_bell:['The harbour bell, fallen from its tower into the deep. It has not rung since the night of the flood.','Something has worn the bronze smooth where a great body brushes past it, over and over, in the dark.'],
 seagate_chain:['The winch of the sea gate, rusted shut. A brass plate reads: "Given to the people of Saltmere by King Edmar, who kept the sea out."','It did not keep the sea out.'],
 stair_marks:['Height marks scratched into the lighthouse wall, one above the other, with ages beside them.','"V. — six." "V. — eight." "V. — eleven, and too proud to stand still." The last mark is for fourteen. Above it, nothing.'],
 lamp_log:['The keeper\'s log. The same line, written every night for three years:','"Lit at dusk. He will see it."'],
 halvard_letter:['Brother Halvard\'s letter to his sister, carried all the way from Wenhollow by a boy in a fish barrel:','"Elda. The hero has come back. Or someone wearing his fire. I tell the village it is him. I can no longer tell which would be worse.','Keep the light on. If it is who I fear, it will bring him to you. If it is who I hope, it will bring him home. — H."']});
Object.assign(LORE_META,{strand_boots:['Bootprints in the Sand','posts'],strand_orders:['Sealed Orders','note'],salt_notice:['Harbour Notice','sign'],docks_ledger:["Harbourmaster's Ledger",'book'],fleet_log:["Admiral's Log",'book'],cliff_cairn:["Sailors' Cairn",'tablet'],
 nave_relic:['The Hearth-Lamp','tablet'],nave_hymn:['The Coronation Hymn','book'],loft_roll:['Choir Roll','note'],drowned_font:['Drowned Font','tablet'],tide_letters:["Smuggler's Satchel",'note'],grotto_tally:['Tally Marks','tablet'],harbour_bell:['The Harbour Bell','smallbell'],
 seagate_chain:['Sea-Gate Winch','sign'],stair_marks:['Height Marks','tablet'],lamp_log:["Keeper's Log",'book'],halvard_letter:["Halvard's Letter",'note']});
Object.assign(NPCNAME,{pell_c:'Pell the Peddler',tobin_c:'Tobin',tobin_l:'Tobin',agna_c:'Sister Agna',captain_c:'Captain Garran',ossian_c:'Ser Ossian',gnasher_c:'',morrow:'Admiral Morrow',matron:'The Choir Matron',elda:'Saint Elda',twins:'Ness'});
// Chapter II NPCs start counting stages from 2 (the end of Chapter I): see NPCOFF in 60_game.js
Object.assign(NPCTALK,{
 tobin_c:[[["You found me! I hid in a fish barrel all the way from Wenhollow. Don't tell Mama.","Brother Halvard gave me a letter for his sister. She keeps the lighthouse at the end of the coast. I said I'd deliver it. Heroes deliver letters, right?","The soldiers here are scared of you. I saw one drop his spear. Why would the Dawnguard be scared of the Dawnblade?"],
   ["The big ship out there has a drowned captain on it. I threw a rock at it. It threw one back."],["I read Halvard's letter. I know I shouldn't have. It's about you, I think. I didn't understand it."]],
  [["You beat the drowned captain! Now you can swing on ropes like a pirate!","...Can I see your face? Just once? You always look away."],["The church sank into the sea. The fishermen say you can still hear singing at low tide."]],
  [["You can swim now? I can't swim. Mama says the sea takes boys who can't."],["The lighthouse is up past the sea gate. Will you take the letter? I'm scared of the lady up there. She talks to the lamp."]]],
 agna_c:[[["Footsteps on the old stones. It's you. I came by cart, and then by boat, and then by prayer.","This is the oldest Hearth in the world. The first fire was lit here, before the sea came up to meet it.","Careful of the relic. It is very old, and it has opinions."],
   ["Every spark goes home, the Hearth says. I have stood here all morning listening. None of them are going home."]],
  [["The children's sparks... I felt them go. Into you. Not home. Into you.","I have been thinking about what that means. I do not like any of my thoughts.","When this is over, will you give one back? Just one. So I know it can be done."],["The sea is very quiet now. I had forgotten it could be."]],
  [["You carry so many now. You are the loudest thing on this coast.","There was a night like this once. The old king brought his son down to the Hearth, and the boy's spark was so loud I had to sit down.","I am an old woman. I am probably wrong."],["Remember what I asked. One spark. Give one back."]]],
 pell_c:[[["Saltmere! Wet, cold, half of it underwater, and every one of them needs a whetstone. I came by cart. The cart did not.","Same wares as ever, and some new. Ore's dear on the coast. Everything's dear on the coast."],["You're still alive. Good for business."],["The soldiers here pay in Dawnguard silver. I'd rather have Ash, frankly. Ash doesn't remember who it belonged to."]]],
 captain_c:[[["You. I left the bridge. A bridge is only a road with a wall around it, I found.","I came to see what the Prince was keeping us from. It's only the sea. All that, for the sea."],
   ["The Dawnguard here won't speak to me. They won't speak to you either, I notice. They watch you like a fire they can't put out."]]],
 ossian_c:[[["I came to hear the choir. Thirty years ago it sang for the coronation. I stood at the back in my new armour.","The boy did not look at the crowd once. Only at the bell. As if he were counting."],["Seventeen strokes. Seventeen verses. He was so very tired, even then."]]],
 gnasher_c:[[["The great hound has found the boy. It lies across the end of the pier with Tobin asleep against its side. It lifts its head when you pass, and thumps its tail once."]]],
 morrow:[[["Still here? Good. A ship needs a watch.","The Prince came aboard once, as a lad. Climbed to the crow's nest and wouldn't come down till dark. Said he could see the whole world from up there."],["Feet wide. Weight low. That's how you stand on a deck. ...You knew that already."]]],
 matron:[[["Shh. They're humming. They have never been allowed to hum.","...Thank you, stranger."],["The seventeenth verse is the crowning. We will never sing it."]]],
 elda:[[["Is that you again? Mind the glass.","I nursed a boy once. A prince, if you can believe it. Up here, every summer. He was afraid of the dark, so I left the lamp on.","He went away to be crowned and never came back. But the light's on. That's the thing about lights."],
   ["Halvard writes that the hero has come back. Halvard always did believe what he needed to."],["You've warm hands, for a stranger."]]],
 twins:[[["Odo's sleeping it off. He'll live. He's too stubborn not to.","The letters? We ran them for the Prince. Most went to the castle. Some went up the lighthouse. Those were the ones he wrote himself."],["Odo says you fight like you've been on a ship. Odo says a lot of things."]]]});
// Tobin at the lighthouse after Saint Elda, depending on what you did
const TOBIN_AFTER={spare:[["Miss Elda says I can stay and help with the lamp! She calls me 'little one'. She calls everyone that, I think.","She asked me what you looked like. I said white hair, all ash. She went quiet. Then she said, 'No. His was dark.'"],["I'm going to be a lighthouse keeper instead of a knight. Knights have to hurt people."]],
 take:[["...The light went out. I lit it again myself. It's not the same.","She was nice to me. She gave me bread and called me little one.","Don't talk to me right now."],["I gave her the letter anyway. I put it by the lamp. She can't read it now."]]};
Object.assign(PEOPLE,{
 morrow:{name:'Admiral Morrow, the Drowned Admiral',bio:['Admiral of the Prince\'s fleet. When the Dawnguard sailed for the castle he scuttled every ship across Saltmere\'s harbour mouth, and went down with his own.','He had known the Prince since the boy was six and fell asleep in his crow\'s nest.']},
 matron:{name:'The Choir Matron',bio:['Mistress of the cathedral choir, who sang the coronation hymn for Prince Varek. The night the sea came in, she told the children to keep singing. They have not stopped.']},
 elda:{name:'Saint Elda, Keeper of the Light',bio:['Brother Halvard\'s sister, keeper of Saltmere\'s lighthouse. She nursed the young Prince through every summer of his childhood, and left the lamp burning because he was afraid of the dark.','She took an ember of his fire to keep the light lit, "so the boy can find his way home".']},
 twins:{name:'Ness and Odo, the Brine Twins',bio:['Smugglers who ran the Prince\'s letters through the sea caves under Saltmere, long after there was anyone left to pay them.']}});
Object.assign(FOES,{
 morrow:{name:'Admiral Morrow',desc:'He sank the Prince\'s fleet across the harbour mouth to keep the Dawnguard from the castle, and the sea came over the wall that same night. He holds the harbour still.\n\nHis anchor never left his hand. The drowned crew still man the guns of ships that lie on the harbour floor.',take:'The harbour is open. The fleet settled into the mud at last.',spare:'He keeps the watch on his drowned deck, feet wide, weight low.'},
 matron:{name:'The Choir Matron',desc:'She led the cathedral choir at the coronation. When the sea came in she kept them singing, and she is still conducting under the water.\n\nThe seventeenth verse of the coronation hymn is the crowning itself. She has never let them reach it.',take:'The children sang the last verse. Then the cathedral was silent.',spare:'The choir hums now. The seventeenth verse will never be sung.'},
 elda:{name:'Saint Elda',desc:'Keeper of the lighthouse at the end of the coast. She took an ember of the Prince\'s fire and burns it in the great lamp, every night, so that "the boy can find his way home".\n\nShe is half-blind from three years of staring into the light. She speaks to the lamp more than to anyone.',take:'The great lamp went dark. Something in you lit.',spare:'She keeps the light. A boy from Wenhollow helps her now.'},
 twins:{name:'Ness and Odo',desc:'Twin smugglers of the sea caves. They ran the Prince\'s sealed letters past the Dawnguard for three years, and kept running them after no one was left to receive them.\n\nNess hangs back with a harpoon. Odo comes at you with two hooks. Fell one, and the other stops holding back.',take:'Ness asked you to look after the letters.',spare:'They stayed in the caves. They know the way out, if they ever want it.'},
 gullet:{name:'Old Gullet',desc:'The great eel of Saltmere harbour, older than the town. The drowned feed it sparks from their own chests, and it has grown fat and slow and very hungry.\n\nIts lure is the brightest thing on the harbour floor. That is the point of it.',take:'Its light went out on the harbour floor.',spare:'It sank into the dark of the harbour, its lure dimmed to an ember.'}});
Object.assign(BOSSLINES,{
 morrow:{intro:[['Admiral Morrow','Ahoy the deck. Stand where you are.'],['Admiral Morrow','No ship passes this harbour. Not the Dawn\'s. Not yours.'],['Admiral Morrow','He told me: let no ship reach the castle. Nineteen, he was. I hold.']],
  kneel:[['Admiral Morrow','...Feet wide. Weight low. Who taught you to stand on a deck like that?'],['Admiral Morrow','No matter. The harbour\'s yours. Do what you like with an old wreck.']],
  take:[['Admiral Morrow','Then let the tide go out at last.'],['','The anchor chain goes slack in his hand. Out in the harbour, the drowned fleet groans and settles into the mud. You find you know how to throw a line, and haul.']],
  spare:[['Admiral Morrow','Leave an old man his ship? ...Aye. I\'ll keep the watch.'],['','He presses his boarding hook into your hands. "You\'ll want this more than me."']]},
 matron:{intro:[['The Choir Matron','Hush. We are in the middle of the hymn.'],['The Choir Matron','Seventeen verses, one for every year of the old king\'s peace. We are on the sixteenth.'],['The Choir Matron','Sing, children. Sing louder than the sea.']],
  kneel:[['The Choir Matron','The seventeenth verse... I never let them reach it.'],['The Choir Matron','If they finish, it is done. He is crowned. And then the fire comes.']],
  take:[['The Choir Matron','Then let them finish.'],['','The drowned children sing the last verse. Then, for the first time in three years, the cathedral is silent. Something in you learns how to breathe the dark water.']],
  spare:[['The Choir Matron','We may keep singing? Quietly, then. Only humming.'],['','She lowers her baton, and the children hum. A thread of cold, clear water-light passes into you all the same.']]},
 elda:{intro:[['Saint Elda','Is someone there? Close the door, you\'re letting the wind in at the lamp.'],['Saint Elda','Oh. You\'re not him. He\'d be grown now. Taller than you, I\'d think.'],['Saint Elda','Go away, stranger. The light has to stay lit. He\'s still out there in the dark.']],
  kneel:[['Saint Elda','The glass... the glass is broken. He won\'t see it now.'],['Saint Elda','...Your hand. It\'s warm. He always had such warm hands, even when he was small.']],
  take:[['Saint Elda','Then the light goes out. Take it, then. Take him home.'],['','The great lamp gutters and goes dark. For a moment the whole coast is black. Then, deep in your chest, something lights.']],
  spare:[['Saint Elda','You\'ll let me keep it lit? ...Thank you. He\'ll come home. You\'ll see.'],['','She turns back to the lamp. Its beam passes over you, and for a heartbeat it feels like being looked for.']]},
 twins:{intro:[['Ness','Odo. Company.'],['Odo','Letters?'],['Ness','No letters. Just him. ...Kill it anyway.']],
  kneel:[['Ness','Odo\'s... still breathing. Good.'],['Ness','Then go on. Do what you came for.']],
  take:[['Ness','Look after the letters. Somebody should.'],['','Her fire passes to you, and with it the way through every cave on this coast.']],
  spare:[['Ness','...We\'ll stay down here. We know the way out, if we ever want it.'],['','She tosses you a satchel. "Something to remember us by. Don\'t read the letters. We never did."']]},
 gullet:{intro:[['','The dark water moves. Something vast turns in the deep, and a little light comes swimming toward you on a long, long stalk.']],
  kneel:[['','The great eel sinks to the harbour floor. Its lure dims to the colour of an ember.']],
  take:[['','You reach into the light. It is full of sparks, hundreds of them, and every one of them is warm.']],
  spare:[['','You leave it. It coils away into the dark, and the sparks in its lure drift free, upward, toward the surface.']]}});
Object.assign(REWARDS,{
 morrow:{name:'Boarding Hook',desc:'An iron hook on a chain, still wet. It wants to catch on something.',gain:'GRAPPLE: press {grapple} near an iron ring to haul yourself to it. Press {jump} to let go early.',take:'+20 max HP',takeApply(s){s.bonusHp+=20},apply(s){s.hasGrapple=true}},
 matron:{name:"Choir's Breath",desc:'Cold water-light, held in the chest like a long note.',gain:'DIVE: you can swim underwater. Hold {down} to dive. {dodge} is a burst of speed.',take:'+15 stamina, +8% damage',takeApply(s){s.bonusSt+=15;s.bonusDmg=(s.bonusDmg||0)+.08},apply(s){s.hasDive=true}},
 elda:{name:'Lantern-Ember',desc:'A coal from the great lamp, still giving off a little light. It smells of lamp-oil and the sea.',gain:'+1 Ember Draught (or, past ten, stronger draughts).',take:'+25 max HP',takeApply(s){s.bonusHp+=25},apply(s){addFlask(s)}},
 twins:{name:"Smuggler's Satchel",desc:'Oiled leather, full of sealed letters. You do not open them.',gain:'+1 Talent point.',take:'+10% damage',takeApply(s){s.bonusDmg=(s.bonusDmg||0)+.1},apply(s){s.tp++}},
 gullet:{name:"Gullet's Pearl",desc:'A pearl the size of a fist, with a spark trapped inside it like a fly in amber.',gain:'+1 Ember Draught (healing charge).',take:'+20 max HP',takeApply(s){s.bonusHp+=20},apply(s){addFlask(s)}}});
// The second memory, after the lighthouse. It must not say whose head the crown is on.
const VISION2=['Another memory surfaces, out of the light.','A bell, counting. Seventeen strokes, slow as a heartbeat.','A boy in a crown, standing very still. You are close enough to touch him.','Across the hall, an old woman with a lamp is crying, and you do not know why.','The memory slips away before you can see the boy\'s face.'];
Object.assign(TIPS,{coast:'East of the March, the road runs into the sea. Saltmere waits ahead.'});

// =============== CHAPTER III: THE FROST PEAKS ===============
// Twist hints are strong here, but nothing says it outright: the Abbot, Isolde and the reliquary all remember a boy.
Object.assign(LORE,{
 tobin_letter:['A letter in a child\'s hand, carried up the mountain by a Dawnguard deserter who would not give his name:','"To the Dawnblade. Miss Elda says I spell good now. The light is still on. A soldier said you are not who everyone thinks. I hit him. Come back and say your name. — Tobin."'],
 pass_orders:['Orders, frozen to a post:','"To every pathfinder above the coast. The white-haired knight is to be stopped on sight. Do not speak to him. Do not look at his face too long. He will seem familiar. — A."'],
 pass_cairn:['A cairn on the high pass, one stone for each traveller the mountain kept.','At the top, a Dawnguard helm, and a name scratched inside it: "Rennick. He looked at me like he knew me. I could not do it."'],
 hroth_mark:['A boundary stone, taller than a man, carved with King Edmar\'s bell and the words: "HERE THE GIANT KEEPS THE PASS FOR THE KING."','Something huge has polished it with its hands, over and over, for years.'],
 abbey_rule:['The Rule of Hallowmere, cut over the gate:','"What is spoken in confession is spoken to the fire, and the fire does not repeat it. Not to kings. Not to heroes. Not to the one who spoke."'],
 confession_grille:['A confessional, its grille furred with frost. On the priest\'s side, a prayer book left open at the rite of absolution.','In the margin, in a careful old hand: "I absolved him. God forgive me, he asked so quietly, and he was so afraid of what he was going to do."'],
 aldren_note:['A note pushed under the Abbot\'s door, never collected:','"Father. I need to know what he told you, the night before Corran. I have to know if he meant to stop. I cannot sleep for it. — A."'],
 cellar_ledger:['The cellarer\'s ledger for the night before Corran:','"One rider, alone, near midnight. Black horse, no banner. The Abbot sent us all to bed. In the morning the rider was gone and the Abbot would not eat."'],
 frozen_monks:['Monks, kneeling in the ice, frozen mid-prayer. Their faces are calm.','They followed the Abbot into the glacier. He did not ask them to.'],
 hunt_tapestry:['A tapestry of a royal hunt, faded white with frost. Hounds, horns, the old king on a grey horse.','In the corner a small boy has lowered his bow. Before him stands a white stag, and the weavers gave it a crown of fire.'],
 relic_portrait:['A small portrait of a boy of perhaps twelve, in hunting green. Someone has scraped the face away with a knife.','They did not scrape the hair. It is dark, almost black.'],
 relic_crown:['A crown cut from paper and painted gold, kept under glass like a holy thing.','The label reads: "Made by the Prince for Lady Isolde, the summer they were betrothed. He was fourteen. She was thirteen. She said yes."'],
 tower_vows:['Wedding vows, written out in a fine hand and never read aloud:','"I will keep your fire when you cannot. I will light the way when you are lost. I will know you, whatever you become."'],
 widow_letter:['A letter on the widow\'s writing desk, folded small, addressed to no one:','"They say he is coming up the mountain with the hero\'s face and an ash-white head. I will know. I knew him in the dark once, I will know him in the light."']});
Object.assign(LORE_META,{tobin_letter:["Tobin's Letter",'note'],pass_orders:['Frozen Orders','note'],pass_cairn:["Travellers' Cairn",'tablet'],hroth_mark:["The King's Stone",'tablet'],abbey_rule:['The Rule of Hallowmere','sign'],
 confession_grille:['The Confessional','book'],aldren_note:['An Unread Note','note'],cellar_ledger:["Cellarer's Ledger",'book'],frozen_monks:['Kneeling Monks','tablet'],hunt_tapestry:['The Hunt Tapestry','sign'],
 relic_portrait:['A Scraped Portrait','note'],relic_crown:['The Paper Crown','tablet'],tower_vows:['Unspoken Vows','note'],widow_letter:["The Widow's Letter",'note']});
Object.assign(NPCNAME,{agna_d:'Sister Agna',morrow_c:'Admiral Morrow',matron_c:'The Choir Matron',kerrin:'Abbot Kerrin',stag:'',isolde:'Lady Isolde',hroth:'Hroth',sentinel:''});

Object.assign(NPCTALK,{
 agna_d:[[["This is where the old king's son was confessed. I can feel it in the stones. Something was given up here.","Your spark is louder than ever. Louder than his was, that night I sat down on the chapel steps.","Have you given one back yet? You promised me. Well. I asked, and you did not say no."],["The monks here pray for one soul only. They will not tell me whose."]],
  [["The Abbot's spark has gone into you too. I felt it from here.","Child, I have to ask, and I am frightened of the answer. When you look in the ice, whose face do you see?"],["Never mind. I am an old woman. Go up to the bell. She has waited long enough."]],
  [["You have the stag's fire now. It burns gold, like a crown.","Lady Isolde is in the tower. She has not come down since Corran. If anyone in the world can tell you who you are, it is her.","...And if she can, child, remember: you can still give it back."]]],
 morrow_c:[[["Didn't expect to see me up a mountain, eh? A ship needs a watch, and so does the boy. Somebody's got to keep an eye on you.","The Dawnguard up here won't stop for anyone. Mind your feet. Wide. Low."],["Cold as the bottom of the harbour. Colder."]]],
 matron_c:[[["The children wanted to see the mountain choir. We have been humming with the monks. They know the hymn. All seventeen verses.","They do not sing the last one either. Nobody does, any more."],["Hush. Listen. The bell up there has not rung since the coronation."]]],
 kerrin:[[["You spared me. I absolved you once and I could not forgive myself. Perhaps you are better at it than I am.","Go up, child. She is in the tower. And whatever she tells you, the fire does not repeat it."],["The ice was warm, you know. Your ember. It kept me warm the whole time."]]],
 stag:[[["The white stag lowers its antlers to you, the way it did once for a boy who would not shoot. The gold has gone out of them. It does not seem to mind."]]],
 isolde:[[["You came back up. Sit with me a while. The bell is quiet now.","I said I would know you, whatever you became. I meant it. I do."],["Go down, love. Whatever is at the castle, go and meet it. I will keep the light on, like Elda."],["You wore it dark, once."]]],
 hroth:[[["THE PASS IS KEPT. THE KING IS... the king is dead? Hroth did not know. Nobody comes up to tell Hroth.","Hroth will keep it anyway. It is something to do."]]],
 sentinel:[[["The empty armour kneels by the reliquary case with its helm bowed. The ember inside it flickers when you come close, like a dog that knows its master's step."]]]});
Object.assign(PEOPLE,{
 kerrin:{name:'Abbot Kerrin, the Frozen Penitent',bio:['Abbot of Hallowmere. He heard the Prince\'s last confession the night before Corran and absolved him. Then he walked into the glacier and let it close over him.']},
 isolde:{name:'Lady Isolde, the White Widow',bio:['She was betrothed to the Prince when they were children. Since Corran she has kept vigil in Hallowmere\'s bell-tower, in her wedding mourning.']},
 hroth:{name:'Hroth the Frost-Giant',bio:['An old giant who held the high pass for King Edmar, and still holds it. Nobody told him the king was dead.']}});
Object.assign(FOES,{
 kerrin:{name:'Abbot Kerrin',desc:'Abbot of Hallowmere, who absolved the Prince the night before Corran and then walked into the glacier in penance. The Prince\'s ember keeps him alive inside the ice.\n\nHe swings a censer on a long chain, calls ice from the floor and the vault, and when pressed, closes himself in ice. Wait for it to burst before you strike.',take:'His ice melted. He smiled, at the end.',spare:'He sits by the glacier, warmer than he has been in years.'},
 stag:{name:'The Rimehart Stag',desc:'The sacred stag of the peaks. As a boy on a royal hunt the Prince lowered his bow and would not shoot it, and it followed the hunt home. Its antlers carry his ember and burn.\n\nIt charges the length of its hollow and leaps on you from afar. A charge that hits the wall leaves it stunned.',take:'The gold went out of its antlers and into you.',spare:'It bowed to you, the way it bowed once to a boy.'},
 isolde:{name:'Lady Isolde',desc:'The Prince\'s betrothed, who has kept vigil in Hallowmere\'s bell-tower since Corran. She duels with a slender blade and a widow\'s veil, and she knows you.\n\nShe parries what she sees coming. Strike her guard and she answers. Her last dance is three strikes from behind.',take:'She closed her eyes and let you take it. "There," she said. "Now you have all of it."',spare:'She stayed in the tower, with the bell, and the light on.'},
 hroth:{name:'Hroth',desc:'A frost-giant who held the high pass for the old king and does not know the king is dead.\n\nSlow and enormous. Watch his fist, his breath along the ground and the boulders he throws high.',take:'The pass is open. Nobody keeps it now.',spare:'He keeps the pass still. It is something to do.'},
 sentinel:{name:'The Hollow Sentinel',desc:'An empty suit of the royal guard, filled with nothing but an ember. It guards the Prince\'s boyhood things in the reliquary.\n\nA halberd that sweeps wide, a whirling advance, and a ring of fire from the empty helm.',take:'The armour fell apart, empty.',spare:'It knelt by the reliquary case, and stayed.'}});
Object.assign(BOSSLINES,{
 kerrin:{intro:[['Abbot Kerrin','So. You came up the mountain after all.'],['Abbot Kerrin','I heard a confession here once. I gave absolution. I should not have.'],['Abbot Kerrin','I absolved you once, child. I will not do it twice.']],
  kneel:[['Abbot Kerrin','The ice is breaking... how warm it was.'],['Abbot Kerrin','Do what you came to do. The fire does not repeat it.']],
  take:[['Abbot Kerrin','Then I am forgiven. Or you are. I never could tell which.'],['','The glacier sighs. You find your hands know how to hold to bare rock, as if they had climbed this mountain before.']],
  spare:[['Abbot Kerrin','Mercy? From... ah. Yes. You always did ask so quietly.'],['','He sits back against the ice and closes his eyes. A cold thread of strength passes into your hands all the same.']]},
 stag:{intro:[['','Snow drifts down through the hollow. Something huge and white lifts its head, and its antlers burn like candles.'],['','It knows you. It lowers its head, and charges.']],
  kneel:[['','The stag folds its legs beneath it and kneels, the way a stag never does. It watches you.']],
  take:[['','You reach into the fire in its antlers. It does not burn you. It never did.']],
  spare:[['','You leave it be. It bows its burning head, and the gold drifts off its antlers and settles around you like a cloak.']]},
 isolde:{intro:[['Lady Isolde','You climbed all this way. In that hair. With that face.'],['Lady Isolde','I said I would know you, whatever you became. Shall I tell you what you are?'],['Lady Isolde','No. Not yet. Dance with me first. You always hated dancing.']],
  kneel:[['Lady Isolde','You still drop your shoulder on the left. You did it at fourteen.'],['Lady Isolde','Go on. Take it, or don\'t. I know you either way.']],
  take:[['Lady Isolde','There. Now you have all of it.'],['','The bell above you rings once, by itself.']],
  spare:[['Lady Isolde','You would leave me something of you? Then I will keep it. I always did.'],['','The bell above you rings once, by itself, very softly.']]},
 hroth:{intro:[['Hroth','WHO COMES UP THE KING\'S PASS?'],['Hroth','Hroth keeps it. For the king. Go back down, little fire.']],
  kneel:[['Hroth','Hroth... is tired. Is the king coming? Hroth has kept it so long.']],
  take:[['Hroth','Tell the king... Hroth kept it.'],['','The giant settles into the snow like a hill.']],
  spare:[['Hroth','Hroth will keep it a little longer, then.'],['','He sits down across the pass, and the snow begins to cover him.']]},
 sentinel:{intro:[['','The empty armour turns its helm toward you. Something inside it, an ember, brightens.'],['','It raises its halberd across the reliquary door.']],
  kneel:[['','The armour sinks to one knee. The ember in the helm gutters.']],
  take:[['','The ember leaves the armour, and the armour falls apart, empty.']],
  spare:[['','You leave the ember where it is. The armour stays kneeling by the case of boyhood things, on guard.']]}});
Object.assign(REWARDS,{
 kerrin:{name:"Penitent's Grip",desc:'The Abbot\'s penance, given up to you. Your hands find holds in bare stone.',gain:'WALL CLIMB: hold toward a wall in mid-air to cling to it, and press {jump} to leap off it.',take:'+25 max HP',takeApply(s){s.bonusHp+=25},apply(s){s.hasClimb=true}},
 stag:{name:'Rimehart Ember',desc:'The gold fire from the white stag\'s antlers. It sits around you like a cloak.',gain:'EMBER SHIELD: ice walls melt before you, and the freezing wind cannot touch you.',take:'+20 stamina, +8% damage',takeApply(s){s.bonusSt+=20;s.bonusDmg=(s.bonusDmg||0)+.08},apply(s){s.hasShield=true}},
 isolde:{name:'The Paper Crown',desc:'She gives you the crown from the reliquary: paper, painted gold, very old, very carefully kept.',gain:'+1 Ember Draught and +1 Talent point.',take:'+30 max HP',takeApply(s){s.bonusHp+=30},apply(s){addFlask(s);s.tp++}},
 hroth:{name:"Giant's Heart",desc:'A stone, warm as a hearth, that beats slowly if you hold it long enough.',gain:'+1 Ember Draught.',take:'+30 max HP',takeApply(s){s.bonusHp+=30},apply(s){addFlask(s)}},
 sentinel:{name:"Sentinel's Oath",desc:'The ember from the empty helm. It still remembers who it swore to guard.',gain:'+1 Talent point.',take:'+10% damage',takeApply(s){s.bonusDmg=(s.bonusDmg||0)+.1},apply(s){s.tp++}}});
// The third memory, after the bell-tower. Strong, but it still never names him.
const VISION3=['A third memory, out of the snow.','A chapel at midnight. A rider\'s cloak, black, dripping on the stones.','Your own hands on the altar rail. In the candlelight they are a young man\'s hands, and the hair that falls across them is dark.','An old priest is saying something gentle. You are saying, over and over, "I have to. I have to. Forgive me."','The memory does not tell you what you had to do.'];

// ================= CHAPTER IV: CASTLE VAREK =================
// The twist lands here. Before the Crowned Shadow falls, everything can still be read the old way: the Loyalists kneel
// because they are mad, Corvin's eyes are old. After it falls, Aldren says the name, and the fourth memory settles it.
Object.assign(LORE,{
 bridge_rope:['The rope bridge to the castle, slung across the gorge from the bell-tower ledge. The planks are new.','Someone has been carrying food across it. Bread crusts, wrapped in cloth, are tied to the rail every few yards, out of the wind.'],
 gate_banner:['The castle\'s great banner, red with the horned crown, has been cut down and trampled at the gate.','Someone has folded one corner of it, carefully, the way you fold a flag for a funeral.'],
 bailey_orders:['Dawnguard orders, nailed to the bailey door:','"Take the castle. Hold the gate. If the man with the ash-white hair comes, do not engage. Send for me. — A."','Under it, in a different hand: "Too late for that, sir."'],
 rampart_view:['From the ramparts you can see all of Corran below, still burning after three years.','The fire never spread past the city walls, and never went out. It is as if something has been keeping it.'],
 hall_table:['The long table in the Steward\'s Hall is laid for one: linen, a silver cup, a candle. The plate is clean.','A card by the plate reads: "For His Highness, when he wakes." It has been rewritten many times. The newest is three days old.'],
 steward_book:['The steward\'s daybook. Every entry for three years is the same:','"Swept the throne room. Laid His Highness\'s place. Kept the fire in. He did not come."','The last entry: "The Dawnguard are at the gate. The fire is in. If he comes, he will find it lit."'],
 gallery_portrait:['A tall portrait under a dust-sheet, the only one in the gallery still covered.','A brass plate on the frame: VAREK, SON OF EDMAR. AT HIS CROWNING.'],
 gallery_family:['A family portrait. King Edmar, grey and smiling. A queen in blue. Between them a boy of about eight, solemn, holding a toy sword the wrong way up.','The boy\'s face has not been cut out. Somebody could not bring themselves to.'],
 throne_crown:['The empty throne. The cushion is still dented. Ash lies on it in the shape of someone sitting.','Scratched into the arm, very small, as if by a fingernail over a long time: I DID NOT WANT IT. I DID NOT WANT IT. I DID NOT WANT IT.'],
 oubliette_names:['The oubliette under the bailey. The walls are covered in names, scratched with a spoon.','At the bottom of the list, newer than the rest: "Oren of Wenhollow. I came to ask him to stop. He listened. He said he could not."'],
 wall_stone:['The broken wall above the sea. A Dawnguard spear is still wedged in the stones where it fell, three years rusted.','There is a dark stain on the rock that the rain has never washed away. Two sets of bootprints, cut into the moss, face each other.']});
Object.assign(LORE_META,{bridge_rope:['The Rope Bridge','sign'],gate_banner:['The Cut Banner','sign'],bailey_orders:['Orders at the Gate','sign'],rampart_view:['The View of Corran','tablet'],hall_table:['A Place Laid for One','tablet'],
 steward_book:["The Steward's Daybook",'book'],gallery_portrait:['The Covered Portrait','easel'],gallery_family:['The Royal Family','easel'],throne_crown:['The Empty Throne','tablet'],oubliette_names:['Names in the Dark','tablet'],wall_stone:['The Broken Wall','tablet']});
// after the reveal the covered portrait can be read again: the cloth has slipped
const PORTRAIT_AFTER=['The dust-sheet has slipped from the portrait. A young man in a crown, nineteen, dark-haired, not smiling.','You know the face. You have only ever seen it from the inside.','He looks so tired, for someone so young.'];
Object.assign(NPCNAME,{agna_k:'Sister Agna',kneel_a:'Loyalist',kneel_b:'Loyalist',kneel_c:'Loyalist',corvin:'Seneschal Corvin',aldren_n:'Aldren'});
Object.assign(NPCTALK,{
 agna_k:[[["Child. I followed the bell down the mountain. An old blind woman can still find a castle that is on fire.","The Loyalists kneel when you pass. Did you notice? They think I cannot see it. I hear them do it.","Your spark is so loud now. It is the loudest thing on this cliff. Louder than his was, the night I sat on the chapel steps.","Whatever is waiting at the top, remember what you promised me. Give one back."],["Go on up. I will sit by the gate fire. Somebody should."]],
  [["You beat the old steward. I heard him weeping from down here. Not from the wound, I think."],["Go on up, child. The throne room is at the top of the stair."]],
  [["You know now. I can hear it in the way you walk.","I knew on the chapel steps, child. I wanted you to find it with your own hands, the way you found everything else.","He is on the wall, the bright one. Whatever you do there, I will still be sitting by this fire when you come down."],["Go. And give one back."]]],
 kneel_a:[[["The Loyalist does not raise his head. \"Highness,\" he says, very quietly. \"We kept it. We kept it all, like you said.\""],["\"Highness.\""]]],
 kneel_b:[[["She is kneeling on the wet stones with her sword laid flat in front of her. \"The Dawnguard are in the bailey, Highness. We will not lift a hand to them. Not unless you say.\""],["She does not look up."]]],
 kneel_c:[[["An old Loyalist, one arm gone. \"I held the coal at the oath,\" he says. \"Till it went out. Look.\" He shows you the scar across his palm. \"It's still warm, Highness. Feel.\""],["\"It's still warm.\""]]],
 corvin:[[["I have laid a second place. You will forgive the linen; it is three years old.","Sit, if you like. Nobody has sat at this table since the coronation."],["The fire is in. I keep it in."]],
  [["...Highness.","I knew. Gods forgive me, I knew in the hall, and I swung at you anyway. I am old, and I wanted it to be a thief."],["The fire is in, Highness. It never went out."]]],
 aldren_n:[[["Aldren sits on the broken wall with his helm beside him, watching the city.","\"The fires are going out down there,\" he says. \"One street at a time. I keep waiting for it to be a trick.\"","\"Go home, Varek. Wherever that is now.\""],["\"Go home.\""]]]});
Object.assign(PEOPLE,{
 corvin:{name:'Seneschal Corvin',bio:['Steward of Castle Varek under King Edmar and his son. For three years he has kept the Prince\'s house exactly as it was: the throne room swept, a place laid at table, the hearth lit.']},
 varek:{name:'Prince Varek',bio:PEOPLE.varek.bio,bio3:['You.','He made the pact to save something. The price was the March. On the night before Corran he rode to Hallowmere and confessed what he meant to do, and then he rode to the wall and lowered his sword.','The pact kept its word. While one ember burned, he did not truly die.']}});
Object.assign(FOES,{
 paladin:{name:'Dawnguard Paladin',desc:'The Dawnguard\'s heavy foot, in gilded plate with a tower shield and a war-hammer. They took the castle gate and mean to hold it.\n\nThe shield stops anything from the front. The hammer comes down hard enough to shake the stones: roll the shockwave, then hit them while the hammer is still in the ground.'},
 corvin:{name:'Seneschal Corvin',desc:'Steward of the Prince\'s house, who has kept it exactly as it was for three years.\n\nTwo sabres, thrown knives and a leaping cross-cut. Once, he calls for the guard. Later, the hearth he kept lit answers him.',take:'The candle at the end of the table went out.',spare:'He laid a second place at the table.'},
 shadow:{name:'The Crowned Shadow',desc:'The last vessel of the pact: an ember grown on the empty throne into the shape of the one who made it, wearing his crown.\n\nIt fights the way you fight. Your combo, your heavy, your roll, your Ember Rise, your draughts. Hit it while it drinks.',take:'It came home.',spare:'It came home.'},
 aldren:{name:'Aldren, the Dawnblade',desc:'Hero of the Dawnguard, who met Prince Varek on the castle wall at Corran three years ago.\n\nA swordsman first. Then wings of light, blades that fall in a line, orbs that follow you, a dive from the sky and Dawnbreak. At the very end he will not fall when he should.',take:'You took the Dawnblade\'s light.',spare:'You left him on the wall, alive.'}});
Object.assign(BOSSLINES,{
 corvin:{intro:[['','The Steward\'s Hall. The long table is laid for one, with linen and a candle, and the hearth is lit.'],['Seneschal Corvin','Another one. They come up the cliff every week now, to pick over the Prince\'s house.'],['Seneschal Corvin','Three years I have kept this hall. Swept it. Laid his place. Kept the fire in.'],['Seneschal Corvin','Draw, thief. The household is at home.']],
  kneel:[['Seneschal Corvin','Highness?'],['Seneschal Corvin','No... forgive me. I am old. The light in here is poor.'],['Seneschal Corvin','Finish it, whoever you are.']],
  take:[['Seneschal Corvin','Mind the fire... for him...'],['','The candle at the end of the long table goes out.']],
  spare:[['Seneschal Corvin','Spared. By a thief. Well, then. I shall lay a second place.'],['','He gets up, slowly, and goes to put another log on the fire.']]},
 shadow:{intro:[['','The throne room. At the far end, on the throne, a figure in black sits very still under a crown of fire.'],['','It stands as you stand. It lifts its sword as you lift yours.'],['The Crowned Shadow','So. The hero comes home.'],['The Crowned Shadow','Come, then. Take it back. Take all of it.']],
  kneel:[['The Crowned Shadow','You cannot... kill...'],['','It does not kneel to you. It reaches for you, like a child reaching for its father.']],
  take:[['','The crown falls and rolls across the floor. The figure comes apart into sparks, and every spark pours into you.'],['','The last flame of the pact is home. For the first time since you woke in the tomb, you are whole.']],
  spare:[['','It comes home.']]},
 aldren:{intro:[['Aldren','This is the place. The rain was just like this.'],['Aldren','You put your sword down that night, Varek. And I did not stop. I have asked myself every night since if I should have.'],['Aldren','Not tonight. Tonight I finish it. Whatever you are now.']],
  kneel:[['Aldren','So. On my knees, on this wall.'],['Aldren','Go on, then. You were always going to.']],
  take:[['','']],spare:[['','']]}});
Object.assign(REWARDS,{
 corvin:{name:"Steward's Keys",desc:'A ring of iron keys to every door in the castle. One is newer than the rest and is tied with a red thread: the gallery.',gain:'+1 Ember Draught.',take:'+30 max HP, +8% damage',takeApply(s){s.bonusHp+=30;s.bonusDmg=(s.bonusDmg||0)+.08},apply(s){addFlask(s)}},
 shadow:{name:'The Last Ember',desc:'The heart of the pact, from the empty throne. It is the warmest thing you have ever held. It was always yours.',gain:'+1 Ember Draught and +1 Talent point.',take:'+40 max HP, +10% damage',takeApply(s){s.bonusHp+=40;s.bonusDmg=(s.bonusDmg||0)+.1},apply(s){addFlask(s);s.tp++}},
 aldren:{name:'The Dawnblade\'s Light',desc:'',gain:'',take:'',takeApply(s){},apply(s){}}});
// The fourth memory: the wall, the rain, his blade. Now it names him.
const VISION4=['The last memory does not surface. It breaks.','Rain on the broken wall. Corran burning below. Your sword is in your hand, and your hand is shaking.','Across the stones the bright knight raises his blade. Aldren. He is shouting something you cannot hear over the fire.',
 'You lower your sword. You rode all night from the mountain to do it.','"It ends here," he says.','"Yes," you say. "Please."','Cold steel. Falling. The smoke.','And then the pact, keeping its word: while one ember burns, he shall not truly die.','You are Varek, son of Edmar. The fire was yours. The war was yours. Every flame you have taken back was yours.'];
const REVEAL_LINES=[['Aldren','...'],['Aldren','Varek.'],['Aldren','I put you over that wall myself. I looked for your body for three days.'],['Aldren','Then the stories started. A man with ash-white hair, walking the March in my name, and every one of your flames going out behind him.'],['Aldren','I knew. I think I knew before you did.'],['Aldren','Meet me on the wall. Where we left it.']];
// Endings. Each is a run of pages; the last is the title card.
const ENDINGS={
 ash:{title:'ASH AND DAWN',pages:{lower:['You lower your sword. You set its point on the wet stones and kneel, the way you knelt here once.','Aldren\'s blade stops a hand\'s breadth from your neck. It shakes. Then he lowers it.'],
   spare:['You stand over him with the sword in your hand, and you do not take his flame.','You set the point on the wet stones and kneel across from him, the way you knelt here once.'],
   common:['Neither of you speaks for a long time. The rain comes down.','"Varek," he says at last. Just your name. Not a curse. Not a sentence.','You put your hand on your chest. The flames you carried home rise out of you as sparks, one for every guardian of the March, each in its own colour, and drift out over the burning city.','Below the wall, the fires begin to go out. One street at a time.','The last spark is your own. You let it go too.']},
  epilogue:'In the spring the bell at Wenhollow rang again. Seventeen strokes, slow as a heartbeat. No one could say who rang it.'},
 fall:{title:'THE SECOND FALL',pages:{lower:['You lower your sword. Aldren\'s blade does not stop.','"You don\'t get to stop now," he says. "Not after all of it."'],
   spare:['You spare him, and turn away. But the flames you took will not be put down.','They roar out of you. The old wall cracks under you both, and the rain takes you over the edge together.'],
   common:['Cold steel. Falling. The smoke.','Somewhere in the March, people who never unswore lift a stone lid in the dark and lay a man with ash-white hair beneath it.','They scratch a mark inside the lid, next to the others. They will wait.']},
  epilogue:'While one ember burns, he shall not truly die. Somewhere, one still burns.'},
 tyrant:{title:'THE TYRANT RETURNS',pages:{take:['You take his flame. The Dawnblade\'s light goes out of the rain, and into you.'],
   common:['You walk back through the castle. In the bailey the Loyalists kneel, and this time you let them.','You sit the throne. The crown fits. It always did.','Below the wall, Corran burns on. You find that you do not mind the light it gives.']},
  epilogue:'The March of Elmorra was a land of wheat and bells. Then Prince Varek came back.'}};
// The credits: the maker, and thanks to the players. Nothing else.
const CREDITS=['THE NAMELESS FLAME','A game by\nSCreativeStudio','Thank you for playing.','For every flame you gave back, and every one you kept:\nthank you for carrying it this far.'];

// ================= ACHIEVEMENTS =================
// One list for the game and for Steam. `id` is the Steam API name: create achievements in Steamworks with exactly these
// names (docs/STEAM_ACHIEVEMENTS.md lists them all, with icons from tools/achievements.js).
// `hidden` ones show as ??? until earned, in the game and in Steam, so they never spoil the twist.
// `b` names the boss the icon shows; `cat` picks the colour of its badge in the game.
// the line before a Heroic echo fight (60_game.js)
const HEROIC_INTRO=D=>`The shrine-fire remembers ${bossNm(D)}. The echo rises, fiercer than the guardian ever was.`;
const ACH=[
 {id:'BOSS_BRANN',name:'Shepherd No More',desc:'Defeat Brann, the Burned Shepherd.',cat:'boss',b:'brann'},
 {id:'BOSS_OSSIAN',name:'The Bell Is Silent',desc:'Defeat Ser Ossian, the Bell-Knight.',cat:'boss',b:'ossian'},
 {id:'BOSS_GNASHER',name:'Good Boy',desc:'Defeat Gnasher, the Prince\'s Hound.',cat:'boss',b:'gnasher'},
 {id:'BOSS_CAPTAIN',name:'The Bridge Is Open',desc:'Defeat Captain Garran, the Bridge-Ward.',cat:'boss',b:'captain'},
 {id:'BOSS_SALLOW',name:'The Lullaby Ends',desc:'Defeat Mother Sallow, Witch of the Mill.',cat:'boss',b:'sallow'},
 {id:'BOSS_MORROW',name:'Down With the Ship',desc:'Defeat Admiral Morrow, the Drowned Admiral.',cat:'boss',b:'morrow'},
 {id:'BOSS_MATRON',name:'The Last Hymn',desc:'Defeat the Choir Matron.',cat:'boss',b:'matron'},
 {id:'BOSS_TWINS',name:'One Life Between Them',desc:'Defeat Ness and Odo, the Brine Twins.',cat:'boss',b:'twins'},
 {id:'BOSS_GULLET',name:'Spat Out',desc:'Defeat Old Gullet, the Harbour\'s Mouth.',cat:'boss',b:'gullet'},
 {id:'BOSS_ELDA',name:'The Lamp at the End of the Coast',desc:'Defeat Saint Elda, Keeper of the Light.',cat:'boss',b:'elda'},
 {id:'BOSS_KERRIN',name:'Absolution',desc:'Defeat Abbot Kerrin, the Frozen Penitent.',cat:'boss',b:'kerrin'},
 {id:'BOSS_STAG',name:'The Hunt Comes Home',desc:'Defeat the Rimehart Stag.',cat:'boss',b:'stag'},
 {id:'BOSS_HROTH',name:'The Pass Is Kept',desc:'Defeat Hroth the Frost-Giant.',cat:'boss',b:'hroth'},
 {id:'BOSS_SENTINEL',name:'Empty Armour',desc:'Defeat the Hollow Sentinel.',cat:'boss',b:'sentinel'},
 {id:'BOSS_ISOLDE',name:'Last Dance',desc:'Defeat Lady Isolde, the White Widow.',cat:'boss',b:'isolde'},
 {id:'BOSS_CORVIN',name:'The Household Is at Home',desc:'Defeat Seneschal Corvin, the Last Loyalist.',cat:'boss',b:'corvin'},
 {id:'BOSS_SHADOW',name:'The Crown Falls',desc:'Defeat the Crowned Shadow.',cat:'boss',b:'shadow',hidden:1},
 {id:'BOSS_ALDREN',name:'On the Broken Wall',desc:'Face Aldren, the Dawnblade, to the end.',cat:'boss',b:'aldren',hidden:1},
 {id:'STORY_NAME',name:'Varek',desc:'Remember your name.',cat:'story',hidden:1},
 {id:'END_ASH',name:'Ash and Dawn',desc:'Give the flames back.',cat:'story',hidden:1},
 {id:'END_FALL',name:'The Second Fall',desc:'Fall from the wall again.',cat:'story',hidden:1},
 {id:'END_TYRANT',name:'The Tyrant Returns',desc:'Take the throne.',cat:'story',hidden:1},
 {id:'END_ALL',name:'Every Way It Ends',desc:'See all three endings.',cat:'story',hidden:1},
 {id:'MERCY_FIRST',name:'Mercy',desc:'Spare a guardian.',cat:'mercy'},
 {id:'MERCY_ALL',name:'The Gentle Hand',desc:'Spare every guardian who kneels to you, in one journey.',cat:'mercy'},
 {id:'TAKE_ALL',name:'Every Ember',desc:'Take every flame offered to you, in one journey.',cat:'mercy'},
 {id:'SIGILS_ALL',name:'Written in Fire',desc:'Find every Ember Sigil.',cat:'explore'},
 {id:'LORE_ALL',name:'What the Ash Remembers',desc:'Read every piece of lore.',cat:'explore'},
 {id:'WEAPONS_ALL',name:'Every Blade',desc:'Carry all six weapons.',cat:'explore'},
 {id:'ORE_MAX',name:'Tempered',desc:'Reinforce a weapon to +6.',cat:'explore'},
 {id:'FLASK_MAX',name:'Ten Draughts',desc:'Carry ten Ember Draughts.',cat:'explore'},
 {id:'LEVEL_20',name:'Kindled',desc:'Reach level 20.',cat:'explore'},
 {id:'TALENT_CAP',name:'Mastery',desc:'Learn a capstone talent.',cat:'explore'},
 {id:'ARTS_ALL',name:'Every Ember Art',desc:'Learn all twelve Ember Arts.',cat:'explore'},
 {id:'PARRY_50',name:'Steady Hand',desc:'Parry 50 attacks.',cat:'combat'},
 {id:'FLAWLESS',name:'Untouched',desc:'Defeat a guardian without being hit.',cat:'combat'},
 {id:'ARMOUR_ALL',name:'Dressed for the Road',desc:'Find every set of armour.',cat:'explore'},
 {id:'HEROIC_FIRST',name:'Echo of Valour',desc:'Defeat a Heroic echo at a shrine.',cat:'combat'},
 {id:'HEROIC_ALL',name:'Every Fire Remembered',desc:'Defeat the Heroic echo of every guardian.',cat:'combat'},
 {id:'NO_DRAUGHT',name:'Ember Enough',desc:'Finish the last fight without drinking an Ember Draught.',cat:'combat'},
 {id:'DEATHS_50',name:'Again',desc:'Fall fifty times. The ash remembers the way back.',cat:'combat'},
 {id:'NGPLUS',name:'From the Ash',desc:'Begin New Game+.',cat:'combat'}];

// ================= EMBER ARTS =================
// Active skills bought with talent points (the Arts tab of the field menu). Three can be equipped at once:
// the Art button alone, Up + Art, and Down + Art. Cooldowns follow one rule: about a second for every 6 points of
// damage, never under 4 s; arts that heal, shield, empower or move you are set by what they do. Damage is before
// your own damage bonuses, which apply to arts as to your weapon.
const ARTS=[
 {id:'wave',name:'Flame Wave',short:'WAVE',cost:1,cd:4,dmg:22,desc:'Strike the ground and send a wave of fire rolling ahead. It passes through every foe it meets.'},
 {id:'step',name:'Ember Step',short:'STEP',cost:1,cd:4,desc:'Flash forward in a burst of embers, untouchable for a moment. Works in the air.'},
 {id:'shot',name:'Cinder Shot',short:'SHOT',cost:1,cd:5,dmg:30,desc:'Flick three burning cinders ahead of you in a fan.'},
 {id:'kindle',name:'Kindle',short:'KINDLE',cost:1,cd:30,desc:'Warm yourself at your own flame: heal 18% of your health over two seconds, and keep fighting while it works.'},
 {id:'burst',name:'Cinder Burst',short:'BURST',cost:2,cd:10,dmg:32,desc:'Flame bursts out all around you, throwing foes back and burning arrows and spells out of the air.'},
 {id:'lance',name:'Ember Lance',short:'LANCE',cost:2,cd:7,dmg:42,desc:'Hurl a spear of fire that flies far and pierces every foe in its path.'},
 {id:'pyre',name:'Rising Pyre',short:'PYRE',cost:2,cd:6,dmg:35,desc:'Leap upward inside a column of fire that burns everything close to you.'},
 {id:'ward',name:'Ward of Ash',short:'WARD',cost:2,cd:24,desc:'Wrap yourself in ash for four seconds: you take half damage, and no blow can stagger you.'},
 {id:'blades',name:'Phantom Blades',short:'BLADES',cost:2,cd:9,dmg:44,desc:'Four blades of old fire fall on the nearest foe, one after another.'},
 {id:'rally',name:'Rally Flame',short:'RALLY',cost:3,cd:32,desc:'For eight seconds you deal 30% more damage and your stamina returns faster.'},
 {id:'meteor',name:'Meteor Fall',short:'METEOR',cost:3,cd:15,dmg:88,desc:'Call four burning stones down on the foes ahead of you.'},
 {id:'inferno',name:'Inferno',short:'INFERNO',cost:3,cd:26,dmg:175,desc:'Pour out a torrent of flame for two seconds. You cannot move while it burns.'}];
const ART_BY=Object.fromEntries(ARTS.map(a=>[a.id,a]));
