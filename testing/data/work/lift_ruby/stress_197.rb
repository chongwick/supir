class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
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
v6 = nil
while true
    v16 = 0
    v22 = v16
    v16 = (v16 + 1 rescue __num(v16) + 1)
    break unless __js_true(v22)
    if __js_true(v16)
        return
        next
    end
    v15 = (v22.to_s + "boom".to_s)
    puts(v15, v22)
    v23 = nil
    v23 = (v23 + 1 rescue __num(v23) + 1)
end
begin
    v49 = proc do |v50|
        if v6
            next 0
        end
        v45 = 0
        v45 = (v45 << v6)
    end
    raise(__thrown(v49))
rescue TypeError, ArgumentError => v6
    v6 = __caught(v6)
    retry
    raise(v6)
rescue StandardError, SystemStackError => v6
    v6 = __caught(v6)
    puts(0)
    v32 = (2 < 4)
    v21 = v32
    v45 = 0
    v45 = (v45 << v6)
    v39 = (v21 > v45 rescue __js_op(:>, v21, v45))
    if v39
        puts(2)
    end
end
