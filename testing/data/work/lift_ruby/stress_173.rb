class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
class Point
end
begin
    v46 = Point
    v47 = v46.new()
    raise(__thrown(v47))
rescue StandardError, SystemStackError => v6
    v6 = __caught(v6)
    v21 = [3]
    v18 = [v21, "a"]
    v46 = Point
    v57 = (2 > v46)
    v55 = v57
    v57 = (v57 + 1 rescue __num(v57) + 1)
    v54 = (v18 < v55 rescue __js_op(:<, v18, v55))
    puts(v54)
rescue TypeError, ArgumentError => v6
    v6 = __caught(v6)
    v36 = nil
    raise(__thrown(v36))
ensure
    puts("done")
end
