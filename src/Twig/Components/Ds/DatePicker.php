<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:DatePicker',
    template: 'ds/DatePicker/DatePicker.html.twig',
)]
final class DatePicker
{
    public string $type = 'columns'; // @options columns, calendar
    public ?string $label = null;
    public ?string $labelHelpText = null;
    public ?string $helperText = null;
    public string $placeholder = 'jj.mm.aaaa';
    public ?string $id = null;
    public ?string $name = null;
    public ?string $value = null; // format dd.mm.yyyy
    public string|bool $required = false;
    public string|bool $disabled = false;
    public ?int $minYear = null; // columns wheel lower bound, defaults to current year - 100
    public ?int $maxYear = null; // columns wheel upper bound, defaults to current year + 10
    public ?string $width = null;
}
