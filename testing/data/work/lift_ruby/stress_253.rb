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
def __regex(source, flags)
    options = (flags.include?("i") ? 1 : 0) | (flags.include?("x") ? 2 : 0) | (flags.include?("m") ? 4 : 0)
    Regexp.new(source, options)
rescue RegexpError, ArgumentError
    Regexp.new(Regexp.escape(source))
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def run_47(*)
    v49 = 7
    return v49
end
begin
    def hot_23(v24 = nil, v25 = nil, *)
        v40 = __regex("a/b+\\/", "i")
        v26 = (v24 + v40 rescue __js_op(:+, v24, v40))
        return v26
    end
    v67 = 4
    v67 += 1
rescue StandardError => v79
end
return
v1 = 0
v2 = 0
while true
    v25 = nil
    break unless v25
    if method(:run_47)
        v12 = StandardError.new("again")
        raise(__thrown(v12))
    end
    v4 = true
    v4 += 1
end
v18 = (v1 == 4)
if v18
end
puts(1)
