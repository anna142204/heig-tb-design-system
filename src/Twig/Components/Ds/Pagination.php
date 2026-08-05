<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Pagination',
    template: 'ds/Pagination/Pagination.html.twig',
)]
final class Pagination
{
    public int $currentPage = 1;
    public int $totalPages = 1;

    /**
     * @var array<int, int>
     */
    public array $pageSizeOptions = [10, 25, 50, 100];
    public int $pageSize = 10;

    // LiveAction name called with {page: n} for Previous/Next/page-number clicks.
    public string $pageAction = 'setPage';

    // LiveAction name called with {size: n} when a page-size option is picked.
    public string $pageSizeAction = 'setPageSize';
}
