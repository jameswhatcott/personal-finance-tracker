using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PersonalFinancetracker.Data;
using PersonalFinancetracker.DTOs;
using PersonalFinancetracker.Models;

namespace PersonalFinancetracker.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TransactionsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public TransactionsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/transactions
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TransactionDto>>> GetTransactions()
        {
            var transactions = await _context.Transactions
                .Include(t => t.Account)
                .Include(t => t.Category)
                .Select(t => new TransactionDto
                {
                    Id = t.Id,
                    Description = t.Description,
                    Amount = t.Amount,
                    Type = t.Type,
                    Date = t.Date,
                    AccountId = t.AccountId,
                    AccountName = t.Account.Name,
                    CategoryId = t.CategoryId,
                    CategoryName = t.Category.Name,
                    Notes = t.Notes,
                    CreatedAt = t.CreatedAt
                })
                .OrderByDescending(t => t.Date)
                .ToListAsync();

            return Ok(transactions);
        }

        // GET: api/transactions/5
        [HttpGet("{id}")]
        public async Task<ActionResult<TransactionDto>> GetTransaction(int id)
        {
            var transaction = await _context.Transactions
                .Include(t => t.Account)
                .Include(t => t.Category)
                .Where(t => t.Id == id)
                .Select(t => new TransactionDto
                {
                    Id = t.Id,
                    Description = t.Description,
                    Amount = t.Amount,
                    Type = t.Type,
                    Date = t.Date,
                    AccountId = t.AccountId,
                    AccountName = t.Account.Name,
                    CategoryId = t.CategoryId,
                    CategoryName = t.Category.Name,
                    Notes = t.Notes,
                    CreatedAt = t.CreatedAt
                })
                .FirstOrDefaultAsync();

            if (transaction == null)
            {
                return NotFound();
            }

            return Ok(transaction);
        }

        // POST: api/transactions
        [HttpPost]
        public async Task<ActionResult<TransactionDto>> CreateTransaction(CreateTransactionDto createTransactionDto)
        {
            // Verify account and category exist
            var account = await _context.Accounts.FindAsync(createTransactionDto.AccountId);
            var category = await _context.Categories.FindAsync(createTransactionDto.CategoryId);

            if (account == null || category == null)
            {
                return BadRequest("Invalid account or category ID");
            }

            var transaction = new Transaction
            {
                Description = createTransactionDto.Description,
                Amount = createTransactionDto.Amount,
                Type = createTransactionDto.Type,
                Date = createTransactionDto.Date,
                AccountId = createTransactionDto.AccountId,
                CategoryId = createTransactionDto.CategoryId,
                Notes = createTransactionDto.Notes
            };

            _context.Transactions.Add(transaction);
            await _context.SaveChangesAsync();

            var transactionDto = new TransactionDto
            {
                Id = transaction.Id,
                Description = transaction.Description,
                Amount = transaction.Amount,
                Type = transaction.Type,
                Date = transaction.Date,
                AccountId = transaction.AccountId,
                AccountName = account.Name,
                CategoryId = transaction.CategoryId,
                CategoryName = category.Name,
                Notes = transaction.Notes,
                CreatedAt = transaction.CreatedAt
            };

            return CreatedAtAction(nameof(GetTransaction), new { id = transaction.Id }, transactionDto);
        }

        // DELETE: api/transactions/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTransaction(int id)
        {
            var transaction = await _context.Transactions.FindAsync(id);
            if (transaction == null)
            {
                return NotFound();
            }

            _context.Transactions.Remove(transaction);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}