const waypointProgram =
  "ryyrbvbrorovryoboroborobvyvvvyyryvroyrboooyyooovbrroroobororrobobooyobrvobyovorovbrvbborvoobvroorrvroyoovvbbvooorrvobyvobvyrobbobrrbyorovbyvrbrrbooryyryrrrrovoyooorrboboyvyorbbooorvborvyyborbboroyrvrrrovrboorrovbrvbrobbvbrrrroorovvoyrrbvoorovvoboorvrrboooybrbrrrooorryrooorbryrorovyyryoyrvrrobbbbovvvorrooroyorovoyryvbvobrbvyorobvyvvyrovrrvvbvbyovvyorrrbyrybyrrrvrrovrovorryoyyrryoorbobrrvovyvrbobrvbvrobrovrbbyoryyoobvorrvboybbobrroyvorooyyovrbbvbyovovooyvbrobobbbyybbrvvrvyrrobbbooovoyovrovbobyvvyrooobyrbvrobvooybvbborooryrbbrvbybrrbroorvbyyyrbvrbyororyrryrrrroyoorryvvyoorbovrvrvbyryvboboroorovvbyryoboroobbbybbovyvorbrvorooovyrbbvoyobvrvvboorroooyyrrbrobyvvbobryorybrbbrrborvybrbroovrbvvrvbvrvrrobovvovoyrrrbyryvooyrobvrboroororovorvrrrorvyoorovvbvrborbrbobrovobvybrovvbboyoooyroorrvroyryvbvoorvbbrbbbbyyryyrovyybororbbrrovvrrvvrrvryoyorororoobvbrboobvvyrbyvbrvrorbvoyyoorovbvybbyoyrrrbvvyvvvboorrrvoyryrvrrrybbvyoybrbbvrvyoobybovroboovororyrbrrboyyvyobrvvvorbobbvybryobrybvooobvroobrrorvyryvobooovbrobrrrvrbyrbbrrvorvvryoyrrrorbvbrbbbovroyvoorooorbvybbobvyyryrvovobrbboy";

const waypointPath = ["r", "o", "y", "g", "b", "v"];

function CountLetter(wpProgram: string): Map<number, number> {
  let letterCount = new Map<number, number>();
  let processString = wpProgram;
  let currentLength = wpProgram.length;
  for (let i = 0; i < waypointPath.length; i++) {
    processString = processString.replaceAll(waypointPath[i], "");
    letterCount.set(i, currentLength - processString.length);
    currentLength = processString.length;
  }
  return letterCount;
}

function RearrangeLetters(wpProgram: string): string {
  let current = 0;
  let newProgram = "";
  let letterStorage = CountLetter(wpProgram);
  let bestNextStepCount = waypointPath.length - 1;

  while (newProgram.length < wpProgram.length) {
    let countOfCurrent = letterStorage.get(current);
    while (countOfCurrent != undefined && countOfCurrent > 0) {
      newProgram += waypointPath[current];
      countOfCurrent--;
      if (countOfCurrent == 0) {
        letterStorage.set(current, countOfCurrent);
      }
    }

    if (current + bestNextStepCount < waypointPath.length) {
      current += bestNextStepCount;
    } else {
      current = current + bestNextStepCount - waypointPath.length;
    }
  }

  return newProgram;
}

function CalculateWaypointStep(wpProgram: string): number {
  let current = 0;
  let next;
  let totalStep = 0;
  for (let i = 0; i < wpProgram.length; i++) {
    next = waypointPath.indexOf(wpProgram[i]);
    let stepsTaken = current - next;
    if (stepsTaken == 0) {
      totalStep += waypointPath.length;
    } else if (stepsTaken < 0) {
      totalStep += Math.abs(stepsTaken);
    } else {
      totalStep += waypointPath.length - stepsTaken;
    }
    current = next;
  }
  return totalStep;
}

//console.log(CalculateWaypointStep(waypointProgram));
//console.log(CountLetter(waypointProgram));
console.log(CalculateWaypointStep(RearrangeLetters(waypointProgram)));
