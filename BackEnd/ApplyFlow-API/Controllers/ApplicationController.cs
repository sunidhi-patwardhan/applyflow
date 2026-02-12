using Microsoft.AspNetCore.Mvc;

namespace ApplyFlow_API.Controllers
{
    public class ApplicationController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
