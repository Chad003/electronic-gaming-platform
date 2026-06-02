import { Gift, Flame, Trophy } from "lucide-react";

const Promotions = () => {
  return (
    <section className="pt-4 mb-16">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-8">Promotions</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-green-700 rounded-2xl p-4">
            <div className="mb-4">
              <Gift className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-bold mb-2">Welcome Bonus</h4>
            <p className="text-xs">Get up to 100% bonus on your first deposit.</p>
          </div>
          <div className="bg-yellow-500 text-black rounded-2xl p-4">
            <div className="mb-4">
              <Flame className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-bold mb-2">Daily Rewards</h4>
            <p className="text-xs">Log in daily and collect free rewards.</p>
          </div>
          <div className="bg-red-600 rounded-2xl p-4">
            <div className="mb-4">
              <Trophy className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-bold mb-2">VIP Club</h4>
            <p className="text-xs">Exclusive perks and cashback for loyal players.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Promotions;
