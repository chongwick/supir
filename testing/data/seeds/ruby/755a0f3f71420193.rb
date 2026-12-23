def index_with_string(h)
  h["foo"]
end

h = Hash.new { |h, k| k.frozen? }

index_with_string(h)
index_with_string(h)
