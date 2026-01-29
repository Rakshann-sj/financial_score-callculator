// ============================================
// STATE MANAGEMENT
// ============================================
let currentInputs = {
    income: 0,
    fixedExpenses: 0,
    variableExpenses: 0,
    savings: 10,
    debt: 0,
    spendingHabits: 3
};

let currentScore = 0;
let simulationActive = false;

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    updateSliderDisplays();
    initializeSimulator();
});

// ============================================
// EVENT LISTENERS
// ============================================
function initializeEventListeners() {
    // Input fields
    document.getElementById('income').addEventListener('input', updateInputs);
    document.getElementById('fixed-expenses').addEventListener('input', updateInputs);
    document.getElementById('variable-expenses').addEventListener('input', updateInputs);
    document.getElementById('debt').addEventListener('input', updateInputs);

    // Sliders with live updates
    const savingsSlider = document.getElementById('savings');
    savingsSlider.addEventListener('input', (e) => {
        updateSliderDisplay('savings', e.target.value);
        updateSliderGradient(e.target, e.target.value, 50);
    });

    const habitsSlider = document.getElementById('spending-habits');
    habitsSlider.addEventListener('input', (e) => {
        updateHabitsDisplay(e.target.value);
        updateSliderGradient(e.target, e.target.value, 5);
    });

    // Calculate button
    document.getElementById('calculate-btn').addEventListener('click', calculateScore);

    // Apply simulation button
    document.getElementById('apply-simulation').addEventListener('click', applySimulation);
}

// ============================================
// SLIDER UPDATES
// ============================================
function updateSliderDisplays() {
    const savingsSlider = document.getElementById('savings');
    updateSliderDisplay('savings', savingsSlider.value);
    updateSliderGradient(savingsSlider, savingsSlider.value, 50);

    const habitsSlider = document.getElementById('spending-habits');
    updateHabitsDisplay(habitsSlider.value);
    updateSliderGradient(habitsSlider, habitsSlider.value, 5);
}

function updateSliderDisplay(type, value) {
    document.getElementById(`${type}-display`).textContent = `${value}%`;
}

function updateHabitsDisplay(value) {
    const labels = ['😇 Very Low', '🙂 Low', '😐 Moderate', '😅 High', '😰 Very High'];
    document.getElementById('habits-display').textContent = labels[value - 1];
}

function updateSliderGradient(slider, value, max) {
    const percentage = (value / max) * 100;
    slider.style.setProperty('--slider-value', `${percentage}%`);
}

// ============================================
// INPUT MANAGEMENT
// ============================================
function updateInputs() {
    currentInputs = {
        income: parseFloat(document.getElementById('income').value) || 0,
        fixedExpenses: parseFloat(document.getElementById('fixed-expenses').value) || 0,
        variableExpenses: parseFloat(document.getElementById('variable-expenses').value) || 0,
        savings: parseFloat(document.getElementById('savings').value) || 0,
        debt: parseFloat(document.getElementById('debt').value) || 0,
        spendingHabits: parseFloat(document.getElementById('spending-habits').value) || 3
    };
}

// ============================================
// SCORE CALCULATION ENGINE
// ============================================
function calculateScore() {
    updateInputs();

    // Validation
    if (currentInputs.income <= 0) {
        alert('⚠️ Please enter your monthly income/allowance to calculate your score!');
        return;
    }

    const score = computeFinancialScore(currentInputs);
    currentScore = score.total;

    // Display results
    displayResults(score);
}

function computeFinancialScore(inputs) {
    let score = 0;
    const breakdown = {};

    // 1. Expense-to-Income Ratio (30 points)
    const totalExpenses = inputs.fixedExpenses + inputs.variableExpenses;
    const expenseRatio = inputs.income > 0 ? (totalExpenses / inputs.income) : 1;
    breakdown.expenseRatio = (expenseRatio * 100).toFixed(1) + '%';

    if (expenseRatio <= 0.5) {
        score += 30; // Excellent
    } else if (expenseRatio <= 0.7) {
        score += 20; // Good
    } else if (expenseRatio <= 0.85) {
        score += 10; // Fair
    } else if (expenseRatio <= 1.0) {
        score += 5; // Poor
    }
    // Over 100% expenses = 0 points

    // 2. Savings Rate (25 points)
    breakdown.savingsRate = inputs.savings + '%';

    if (inputs.savings >= 20) {
        score += 25; // Elite
    } else if (inputs.savings >= 15) {
        score += 20; // Great
    } else if (inputs.savings >= 10) {
        score += 15; // Good
    } else if (inputs.savings >= 5) {
        score += 8; // Fair
    } else {
        score += 3; // Poor
    }

    // 3. Debt Burden (25 points)
    const debtRatio = inputs.income > 0 ? (inputs.debt / inputs.income) : 0;

    if (debtRatio === 0) {
        score += 25; // No debt
        breakdown.debtBurden = 'None 🎉';
    } else if (debtRatio <= 0.1) {
        score += 20; // Very low
        breakdown.debtBurden = 'Very Low';
    } else if (debtRatio <= 0.2) {
        score += 12; // Low
        breakdown.debtBurden = 'Low';
    } else if (debtRatio <= 0.3) {
        score += 6; // Moderate
        breakdown.debtBurden = 'Moderate';
    } else {
        score += 0; // High
        breakdown.debtBurden = 'High ⚠️';
    }

    // 4. Spending Habits (20 points)
    const habitsScore = {
        1: 20, // Very disciplined
        2: 15, // Disciplined
        3: 10, // Moderate
        4: 5,  // Impulsive
        5: 0   // Very impulsive
    };
    score += habitsScore[inputs.spendingHabits] || 0;

    const habitsLabels = {
        1: 'Excellent 😇',
        2: 'Good 🙂',
        3: 'Fair 😐',
        4: 'Needs Work 😅',
        5: 'Risky 😰'
    };
    breakdown.spendingControl = habitsLabels[inputs.spendingHabits] || 'Unknown';

    return {
        total: Math.min(100, Math.max(0, Math.round(score))),
        breakdown,
        inputs
    };
}

// ============================================
// RESULTS DISPLAY
// ============================================
function displayResults(scoreData) {
    // Hide initial state, show results
    document.getElementById('results-initial').classList.add('hidden');
    document.getElementById('results-content').classList.remove('hidden');

    // Animate score
    animateScore(scoreData.total);

    // Update badge
    updateBadge(scoreData.total);

    // Update breakdown
    document.getElementById('expense-ratio').textContent = scoreData.breakdown.expenseRatio;
    document.getElementById('savings-rate').textContent = scoreData.breakdown.savingsRate;
    document.getElementById('debt-burden').textContent = scoreData.breakdown.debtBurden;
    document.getElementById('spending-control').textContent = scoreData.breakdown.spendingControl;

    // Generate suggestions
    generateSuggestions(scoreData);

    // Generate financial plan
    generateFinancialPlan(scoreData);
}

function animateScore(targetScore) {
    const scoreElement = document.getElementById('score-number');
    const progressRing = document.getElementById('score-progress-ring');

    // Animate number
    let currentValue = 0;
    const duration = 1500;
    const increment = targetScore / (duration / 16);

    const animation = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetScore) {
            currentValue = targetScore;
            clearInterval(animation);
        }
        scoreElement.textContent = Math.round(currentValue);
    }, 16);

    // Animate ring
    const circumference = 534; // 2 * PI * radius (85)
    const offset = circumference - (targetScore / 100) * circumference;

    setTimeout(() => {
        progressRing.style.strokeDashoffset = offset;

        // Update ring color based on score
        if (targetScore >= 75) {
            progressRing.style.stroke = '#4ade80'; // Green
        } else if (targetScore >= 50) {
            progressRing.style.stroke = '#60a5fa'; // Blue
        } else if (targetScore >= 25) {
            progressRing.style.stroke = '#fbbf24'; // Yellow
        } else {
            progressRing.style.stroke = '#f87171'; // Red
        }
    }, 100);
}

function updateBadge(score) {
    const badge = document.getElementById('badge');
    const message = document.getElementById('badge-message');

    // Remove all badge classes
    badge.className = 'badge';

    if (score >= 75) {
        badge.classList.add('elite');
        badge.textContent = '🌟 Elite';
        message.textContent = 'Outstanding financial management! You\'re crushing it! 🎉';
    } else if (score >= 50) {
        badge.classList.add('smart');
        badge.textContent = '💎 Smart';
        message.textContent = 'Great job! You\'re on the right track to financial success! 🚀';
    } else if (score >= 25) {
        badge.classList.add('stable');
        badge.textContent = '⚖️ Stable';
        message.textContent = 'You\'re doing okay, but there\'s room for improvement! 💪';
    } else {
        badge.classList.add('poor');
        badge.textContent = '⚠️ Poor';
        message.textContent = 'Let\'s work on building better financial habits! 🎯';
    }
}

// ============================================
// SUGGESTIONS GENERATOR
// ============================================
function generateSuggestions(scoreData) {
    const suggestions = [];
    const { inputs, breakdown } = scoreData;

    // Analyze expense ratio
    const expenseRatio = (inputs.fixedExpenses + inputs.variableExpenses) / inputs.income;
    if (expenseRatio > 0.85) {
        suggestions.push({
            icon: '💰',
            text: `Your expenses are ${(expenseRatio * 100).toFixed(0)}% of your income! Try to reduce variable expenses like entertainment and dining out. Aim for keeping total expenses below 70% of income.`
        });
    } else if (expenseRatio > 0.7) {
        suggestions.push({
            icon: '📉',
            text: 'Good job keeping expenses under control! Try to identify 2-3 areas where you can cut back by 10-15% to increase your savings potential.'
        });
    }

    // Analyze savings
    if (inputs.savings < 10) {
        suggestions.push({
            icon: '🐷',
            text: `You're currently saving only ${inputs.savings}% of your income. Try the "pay yourself first" method - automatically save at least 10-15% before spending on anything else!`
        });
    } else if (inputs.savings < 20) {
        suggestions.push({
            icon: '📈',
            text: `Great start with ${inputs.savings}% savings! Challenge yourself to increase it to 20% by cutting one unnecessary subscription or reducing dining out expenses.`
        });
    } else {
        suggestions.push({
            icon: '🌟',
            text: `Amazing ${inputs.savings}% savings rate! Consider investing some of this in mutual funds or SIPs for long-term wealth building.`
        });
    }

    // Analyze debt
    const debtRatio = inputs.debt / inputs.income;
    if (debtRatio > 0.3) {
        suggestions.push({
            icon: '💳',
            text: 'Your debt burden is high! Focus on paying off high-interest debts first. Consider talking to a financial counselor or using the debt snowball method.'
        });
    } else if (debtRatio > 0.15) {
        suggestions.push({
            icon: '⚡',
            text: 'Work on reducing your debt by allocating any extra income or bonuses toward loan repayment. Even ₹500 extra per month makes a big difference!'
        });
    } else if (inputs.debt === 0) {
        suggestions.push({
            icon: '🎉',
            text: 'Debt-free living is amazing! Maintain this by avoiding unnecessary loans and using credit cards responsibly (pay full balance monthly).'
        });
    }

    // Analyze spending habits
    if (inputs.spendingHabits >= 4) {
        suggestions.push({
            icon: '🎯',
            text: 'Impulsive spending detected! Try the 24-hour rule: wait a day before making non-essential purchases. You\'ll be surprised how many things you don\'t actually need!'
        });
    } else if (inputs.spendingHabits === 3) {
        suggestions.push({
            icon: '📝',
            text: 'Track your daily expenses for a month using an app or notebook. This awareness alone can help you identify and eliminate unnecessary spending patterns.'
        });
    }

    // Ensure we have exactly 3 suggestions
    while (suggestions.length < 3) {
        const extraTips = [
            {
                icon: '📱',
                text: 'Use budgeting apps like Walnut, Money Manager, or ET Money to track your spending automatically and get insights into your financial patterns.'
            },
            {
                icon: '🎓',
                text: 'As a student, look for free resources! Use educational discounts, library access, and free online courses instead of paid alternatives.'
            },
            {
                icon: '💡',
                text: 'Start a side hustle! Freelancing, tutoring, or selling skills online can boost your income and improve your financial fitness score significantly.'
            },
            {
                icon: '🍱',
                text: 'Meal prep for the week! Cooking at home instead of eating out can save ₹3000-5000 per month, which goes straight to your savings.'
            }
        ];

        const randomTip = extraTips[Math.floor(Math.random() * extraTips.length)];
        if (!suggestions.some(s => s.text === randomTip.text)) {
            suggestions.push(randomTip);
        }
    }

    // Display suggestions
    const suggestionsContainer = document.getElementById('suggestions');
    suggestionsContainer.innerHTML = suggestions.slice(0, 3).map(s => `
        <div class="suggestion-item">
            <span class="suggestion-icon">${s.icon}</span>
            <p class="suggestion-text">${s.text}</p>
        </div>
    `).join('');
}

// ============================================
// WHAT IF SIMULATOR
// ============================================
function initializeSimulator() {
    const simIncome = document.getElementById('sim-income');
    const simExpenses = document.getElementById('sim-expenses');
    const simSavings = document.getElementById('sim-savings');

    simIncome.addEventListener('input', (e) => {
        updateSimDisplay('income', e.target.value);
        calculateSimulation();
    });

    simExpenses.addEventListener('input', (e) => {
        updateSimDisplay('expenses', e.target.value);
        calculateSimulation();
    });

    simSavings.addEventListener('input', (e) => {
        updateSimDisplay('savings', e.target.value);
        calculateSimulation();
    });
}

function updateSimDisplay(type, value) {
    const displayId = `sim-${type}-value`;
    const sign = value >= 0 ? '+' : '';
    document.getElementById(displayId).textContent = `${sign}${value}%`;
}

function calculateSimulation() {
    if (currentScore === 0) {
        document.getElementById('sim-score').textContent = '--';
        document.getElementById('sim-change').textContent = 'Calculate your score first!';
        document.getElementById('sim-change').className = 'sim-change neutral';
        return;
    }

    // Get simulation adjustments
    const incomeChange = parseFloat(document.getElementById('sim-income').value) / 100;
    const expenseChange = parseFloat(document.getElementById('sim-expenses').value) / 100;
    const savingsChange = parseFloat(document.getElementById('sim-savings').value) / 100;

    // Apply changes to current inputs
    const simInputs = {
        income: currentInputs.income * (1 + incomeChange),
        fixedExpenses: currentInputs.fixedExpenses * (1 + expenseChange),
        variableExpenses: currentInputs.variableExpenses * (1 + expenseChange),
        savings: Math.max(0, Math.min(50, currentInputs.savings * (1 + savingsChange))),
        debt: currentInputs.debt,
        spendingHabits: currentInputs.spendingHabits
    };

    // Calculate new score
    const simScore = computeFinancialScore(simInputs);
    const scoreDiff = simScore.total - currentScore;

    // Display simulation result
    document.getElementById('sim-score').textContent = simScore.total;

    const changeElement = document.getElementById('sim-change');
    if (scoreDiff > 0) {
        changeElement.textContent = `+${scoreDiff} points! 📈`;
        changeElement.className = 'sim-change positive';
    } else if (scoreDiff < 0) {
        changeElement.textContent = `${scoreDiff} points 📉`;
        changeElement.className = 'sim-change negative';
    } else {
        changeElement.textContent = 'No change';
        changeElement.className = 'sim-change neutral';
    }
}

function applySimulation() {
    const incomeChange = parseFloat(document.getElementById('sim-income').value) / 100;
    const expenseChange = parseFloat(document.getElementById('sim-expenses').value) / 100;
    const savingsChange = parseFloat(document.getElementById('sim-savings').value) / 100;

    // Apply to input fields
    document.getElementById('income').value = Math.round(currentInputs.income * (1 + incomeChange));
    document.getElementById('fixed-expenses').value = Math.round(currentInputs.fixedExpenses * (1 + expenseChange));
    document.getElementById('variable-expenses').value = Math.round(currentInputs.variableExpenses * (1 + expenseChange));

    const newSavings = Math.max(0, Math.min(50, currentInputs.savings * (1 + savingsChange)));
    document.getElementById('savings').value = Math.round(newSavings);
    updateSliderDisplay('savings', Math.round(newSavings));
    updateSliderGradient(document.getElementById('savings'), newSavings, 50);

    // Reset simulator
    document.getElementById('sim-income').value = 0;
    document.getElementById('sim-expenses').value = 0;
    document.getElementById('sim-savings').value = 0;
    updateSimDisplay('income', 0);
    updateSimDisplay('expenses', 0);
    updateSimDisplay('savings', 0);

    // Recalculate
    calculateScore();

    // Show feedback
    alert('✅ Scenario applied! Your inputs have been updated. Check your new score above!');
}

// ============================================
// FINANCIAL PLAN GENERATOR
// ============================================
function generateFinancialPlan(scoreData) {
    const { total: score, inputs } = scoreData;
    const timeline = [];

    // Customize plan intro based on score
    const planIntro = document.getElementById('plan-intro');

    if (score >= 75) {
        planIntro.textContent = '🌟 You\'re doing amazing! Here\'s how to maintain and elevate your elite status:';

        timeline.push({
            phase: 'Immediate',
            icon: '🎯',
            title: 'Optimize Your Investment Strategy',
            description: 'With your strong financial foundation, it\'s time to make your money work harder for you.',
            actions: [
                { icon: '📊', text: 'Research and start SIP in index funds' },
                { icon: '💰', text: 'Explore tax-saving instruments (ELSS, PPF)' },
                { icon: '📈', text: 'Consider diversifying into debt funds' }
            ]
        });

        timeline.push({
            phase: 'This Month',
            icon: '💎',
            title: 'Build Your Emergency Fund',
            description: 'Secure a safety net covering 6 months of expenses for unexpected situations.',
            actions: [
                { icon: '🏦', text: 'Open high-interest savings account' },
                { icon: '💵', text: 'Set aside 3-6 months of expenses' },
                { icon: '🔒', text: 'Keep it liquid and easily accessible' }
            ]
        });

        timeline.push({
            phase: '3 Months',
            icon: '🚀',
            title: 'Level Up Your Financial Knowledge',
            description: 'Invest in learning to make even smarter financial decisions.',
            actions: [
                { icon: '📚', text: 'Read "Rich Dad Poor Dad" or similar books' },
                { icon: '🎓', text: 'Take online course on investing basics' },
                { icon: '👥', text: 'Join finance communities for insights' }
            ]
        });

        timeline.push({
            phase: '6 Months',
            icon: '🌱',
            title: 'Explore Additional Income Streams',
            description: 'Build wealth faster by creating multiple revenue sources.',
            actions: [
                { icon: '💻', text: 'Start freelancing in your skill area' },
                { icon: '📝', text: 'Create and monetize content online' },
                { icon: '🎨', text: 'Turn hobbies into side income' }
            ]
        });

    } else if (score >= 50) {
        planIntro.textContent = '💎 Great start! Follow this plan to reach elite financial fitness:';

        timeline.push({
            phase: 'Week 1',
            icon: '📊',
            title: 'Audit Your Current Spending',
            description: 'Understanding where your money goes is the first step to better control.',
            actions: [
                { icon: '📱', text: 'Download budgeting app (Walnut/ET Money)' },
                { icon: '📝', text: 'Track every expense for 7 days' },
                { icon: '🔍', text: 'Identify top 3 spending categories' }
            ]
        });

        timeline.push({
            phase: 'This Month',
            icon: '✂️',
            title: 'Cut Unnecessary Expenses',
            description: 'Free up money by eliminating wasteful spending habits.',
            actions: [
                { icon: '📺', text: 'Cancel unused subscriptions' },
                { icon: '🍔', text: 'Reduce dining out by 50%' },
                { icon: '🛍️', text: 'Implement 24-hour rule for purchases' }
            ]
        });

        timeline.push({
            phase: '2 Months',
            icon: '🐷',
            title: 'Boost Your Savings Rate',
            description: `Increase savings from ${inputs.savings}% to at least 20% of income.`,
            actions: [
                { icon: '⚡', text: 'Set up automatic monthly transfers' },
                { icon: '🎯', text: 'Save windfall income (gifts, bonuses)' },
                { icon: '💪', text: 'Challenge yourself to no-spend days' }
            ]
        });

        timeline.push({
            phase: '3 Months',
            icon: '📈',
            title: 'Start Building Wealth',
            description: 'Begin your investment journey with small, consistent steps.',
            actions: [
                { icon: '💰', text: 'Start SIP with ₹500-1000/month' },
                { icon: '📚', text: 'Learn basics of mutual funds' },
                { icon: '🎯', text: 'Set 1-year financial goals' }
            ]
        });

    } else if (score >= 25) {
        planIntro.textContent = '⚖️ Time to take control! Here\'s your stability roadmap:';

        timeline.push({
            phase: 'This Week',
            icon: '🎯',
            title: 'Stop the Financial Bleeding',
            description: 'Immediate actions to prevent your situation from worsening.',
            actions: [
                { icon: '❌', text: 'Freeze all non-essential spending now' },
                { icon: '💳', text: 'Put credit cards away temporarily' },
                { icon: '📊', text: 'List all your debts and expenses' }
            ]
        });

        timeline.push({
            phase: 'Week 2-4',
            icon: '💰',
            title: 'Create a Survival Budget',
            description: `With ₹${inputs.income} income, prioritize essentials and start saving something.`,
            actions: [
                { icon: '🏠', text: 'Cap fixed expenses at 50% of income' },
                { icon: '🍱', text: 'Meal prep to cut food costs by 30%' },
                { icon: '🚶', text: 'Walk or bike to save transport money' }
            ]
        });

        timeline.push({
            phase: '1 Month',
            icon: '🐷',
            title: 'Start Saving (Even Small Amounts)',
            description: 'Begin with just 5% and gradually increase to 10%.',
            actions: [
                { icon: '💵', text: `Save ₹${Math.round(inputs.income * 0.05)}/month minimum` },
                { icon: '🏦', text: 'Open separate savings account' },
                { icon: '📱', text: 'Use spare change saving apps' }
            ]
        });

        timeline.push({
            phase: '2-3 Months',
            icon: '⚡',
            title: 'Tackle Your Debt Problem',
            description: inputs.debt > 0 ? 'Focus on eliminating high-interest debt first.' : 'Maintain debt-free status and build credit wisely.',
            actions: inputs.debt > 0 ? [
                { icon: '🎯', text: 'Pay minimum on all, extra on highest interest' },
                { icon: '💪', text: 'Find ways to earn extra ₹1000-2000' },
                { icon: '📞', text: 'Consider debt consolidation if needed' }
            ] : [
                { icon: '✅', text: 'Avoid taking any new loans' },
                { icon: '💳', text: 'Use credit card only if you can pay full' },
                { icon: '🎓', text: 'Learn about building credit score' }
            ]
        });

    } else {
        planIntro.textContent = '⚠️ Emergency plan! Let\'s turn this around immediately:';

        timeline.push({
            phase: 'TODAY',
            icon: '🚨',
            title: 'Financial Emergency - Take Control NOW',
            description: 'Your financial situation needs immediate intervention. Start with these critical steps.',
            actions: [
                { icon: '⛔', text: 'STOP all discretionary spending immediately' },
                { icon: '📋', text: 'Write down every rupee you owe' },
                { icon: '📞', text: 'Call family/mentor for honest conversation' }
            ]
        });

        timeline.push({
            phase: 'This Week',
            icon: '💡',
            title: 'Survival Mode Budget',
            description: 'Focus only on absolute essentials: food, shelter, critical bills.',
            actions: [
                { icon: '🍚', text: 'Buy only basic groceries, cook at home' },
                { icon: '❌', text: 'Cancel ALL subscriptions (Netflix, etc.)' },
                { icon: '📱', text: 'Switch to cheaper mobile plan' }
            ]
        });

        timeline.push({
            phase: '2 Weeks',
            icon: '💰',
            title: 'Emergency Income Boost',
            description: `Your ₹${inputs.income} income isn\'t enough. Find ways to earn more immediately.`,
            actions: [
                { icon: '🎯', text: 'Sell unused items on OLX/Quickr' },
                { icon: '👔', text: 'Take any part-time work available' },
                { icon: '💻', text: 'Offer tutoring or freelance services' }
            ]
        });

        timeline.push({
            phase: '1 Month',
            icon: '📚',
            title: 'Financial Education & Counseling',
            description: 'Learn money management basics to prevent this from happening again.',
            actions: [
                { icon: '🎓', text: 'Watch free financial literacy videos' },
                { icon: '👥', text: 'Join student finance support groups' },
                { icon: '📖', text: 'Read "The Total Money Makeover"' }
            ]
        });
    }

    // Render the timeline
    const timelineContainer = document.getElementById('financial-timeline');
    timelineContainer.innerHTML = timeline.map(item => `
        <div class="timeline-item">
            <div class="timeline-marker">${item.icon}</div>
            <div class="timeline-content">
                <span class="timeline-phase">${item.phase}</span>
                <h4 class="timeline-title">${item.title}</h4>
                <p class="timeline-description">${item.description}</p>
                <div class="timeline-actions">
                    ${item.actions.map(action => `
                        <span class="action-tag">
                            <span class="action-tag-icon">${action.icon}</span>
                            ${action.text}
                        </span>
                    `).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}
