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
def __caught(error)
    SeqThrown === error ? error.value : error
end
v40 = nil
Object.define_method(:hot_1) do |v2 = nil, v3 = nil, *|
    puts(v40)
    puts("none")
    return v40
end
v6 = nil
def run_25(*)
    return
    return "b"
end
v29 = run_25()
v9 = hot_1(method(:hot_1), v29)
return
v10 = nil
v51 = 0
while (v51 < 200 rescue __js_op(:<, v51, 200))
    begin
        v57 = hot_1(nil, nil)
    rescue StandardError, SystemStackError => v61
        v61 = __caught(v61)
    end
    (v51 = (v51 + 1 rescue __num(v51) + 1))
end
sw_32 = case nil
when nil then 0
else 1
end
while true
    if sw_32 <= 0
        puts(1)
        v40 = nil
        break
    end
    break
end
puts("b")
puts(v6)
puts(method(:run_25))
puts("a")
v30 = nil
