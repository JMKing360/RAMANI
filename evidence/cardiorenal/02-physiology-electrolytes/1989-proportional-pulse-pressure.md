# Proportional pulse pressure: the one validated pulse pressure threshold
Citation: Stevenson LW, Perloff JK. The limited reliability of physical signs for estimating hemodynamics in chronic heart failure. JAMA 1989;261(6):884-888. PMID: 2913385.
Verification: PubMed record and published abstract. JAMA articles of 1989 carry no DOI in the PubMed record, so this card cites the PMID.
Era: the paper that turned a bedside observation into a number with a sensitivity and a specificity.

## The question
The cardiovascular examination was the basis for diagnosis and treatment in chronic heart failure, and the relationship between what the hands and eyes find, filling pressure and cardiac output had never been established in that population.

## Design
Prospective comparison of physical signs with hemodynamic measurements. [V]

## Population
50 patients with known chronic heart failure, ejection fraction 0.18 plus or minus 0.06. [V]

## Results
Rales, edema and a raised mean jugular venous pressure were all absent in 18 of 43 patients whose pulmonary capillary wedge pressure was 22 mmHg or higher; the combination had 58 percent sensitivity and 100 percent specificity. [V]
Proportional pulse pressure correlated with cardiac index, r = 0.82. [V]
Proportional pulse pressure below 25 percent had 91 percent sensitivity and 83 percent specificity for a cardiac index below 2.2 L/min/m2. [V]

## Considerations and limitations
Fifty patients at one centre, all with severe systolic dysfunction at a mean ejection fraction of 18 percent, so the threshold is established in that population and not in the preserved ejection fraction patient or the acutely ill one. The authors' own framing is that the signs of congestion are unreliable while the pulse pressure reading is reliable, which is the opposite of how the examination is usually taught.

## What it changed
Proportional pulse pressure, which is (systolic minus diastolic) divided by systolic, became the bedside estimate of cardiac output, and it is the only pulse pressure threshold in cardiology with a sensitivity and a specificity attached to it.

## Why this card decides a slider bound
The engine enters systolic and diastolic as two numbers, and the question of how far apart they must stay has no answer in the literature as an absolute. No minimum pulse pressure in humans has been published, and no maximum either. What has been established is proportional, and that is the reason a floor in mmHg would be wrong rather than merely arbitrary: a pulse pressure of 25 mmHg is 12 percent of a systolic of 200 and 29 percent of a systolic of 85. The first is profound low output and the second is an ordinary reading. One number, two opposite patients.
So the engine holds the pair apart only by the measurement increment, which is what makes them two readings rather than one, and it reads the proportion out loud instead of capping it. The widest pulse pressures are not an error to be bounded either: chronic severe aortic regurgitation and isolated systolic hypertension of age are exactly the patients the map exists to teach.

## Teaching
- Board pearl: proportional pulse pressure below 25 percent means a cardiac index below 2.2, at 91 percent sensitivity and 83 percent specificity. It needs no catheter and no machine.
- The misconception it corrects: that congestion is what the examination reads well. In this cohort rales, edema and a raised venous pressure were all three absent in 18 of 43 patients with a wedge pressure of 22 or more. The examination reads output better than it reads congestion.
- Axes: pump, delivery.

## Illustration spec
A single scatter of proportional pulse pressure against cardiac index with the 25 percent vertical and the 2.2 horizontal drawn through it, the four quadrants labelled by what each means at the bedside, and the correlation quoted beside it. Navy on white, the two threshold lines in heavier weight.

## Sources
PubMed PMID 2913385.
