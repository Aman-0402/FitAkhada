export const whatsappUrl = (phone, text) =>
  `https://wa.me/${phone ? `91${phone}` : ""}?text=${encodeURIComponent(text)}`;

/** What a plan costs, per month and saved against paying month by month. */
export function fee(plans, id, trainerPerMonth, withTrainer) {
  const plan = plans.find((p) => p.id === id) ?? plans[0];
  const total = plan.price + (withTrainer ? trainerPerMonth * plan.months : 0);
  return { plan, total, perMonth: Math.round(total / plan.months), saving: plans[0].price * plan.months - plan.price };
}

export const joinMessage = (place, f, withTrainer) =>
  [`I want to join ${place}`, `Plan: ${f.plan.name}`, `Personal trainer: ${withTrainer ? "Yes" : "No"}`, `Total: Rs ${f.total}`].join("\n");

export const trialMessage = (place, { name, goal, batch }) =>
  [`Free trial request for ${place}`, `Name: ${name.trim()}`, `Goal: ${goal}`, `Batch: ${batch}`].join("\n");
