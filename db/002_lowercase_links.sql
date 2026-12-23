-- The addresses of the pages are now in lower case: /HelpCenter became /help-center.
update notices set href = lower(regexp_replace(href, '([a-z])([A-Z])', '\1-\2', 'g')) where href ~ '[A-Z]';
